import { LEGAL_VERSION } from "@/content/legal";
import { adminAuth, adminDb, founderEmails } from "@/lib/firebase/admin";
import { errorResponse, verifyRequest } from "@/lib/server/auth";
import { audit } from "@/lib/server/audit";
import type { Role } from "@/lib/types";

export const runtime = "nodejs";

/**
 * Har kirishdan keyin chaqiriladi:
 *  - users/{uid} profilini yaratadi (agar yo'q bo'lsa)
 *  - asoschi (FOUNDER_ADMIN_EMAIL_1/2) emaili tasdiqlangan bo'lsa admin rolini beradi
 *  - Firestore'dagi rolni Auth custom claim bilan sinxronlaydi
 * Rolni faqat shu server kodi belgilaydi — foydalanuvchi o'zini admin qila olmaydi.
 */
export async function POST(req: Request) {
  try {
    const token = await verifyRequest(req);
    const body = (await req.json().catch(() => ({}))) as { displayName?: string; consent?: boolean };
    const email = (token.email ?? "").toLowerCase();
    const isFounder = Boolean(email) && token.email_verified === true && founderEmails().includes(email);

    const ref = adminDb().collection("users").doc(token.uid);
    const snap = await ref.get();
    const now = Date.now();
    let role: Role;
    // Rozilik dalili: qaysi tahrirga va qachon rozi bo'lingani
    const consent = body.consent === true ? { consentVersion: LEGAL_VERSION, consentAt: now } : {};

    if (!snap.exists) {
      role = isFounder ? "admin" : "student";
      const displayName =
        (typeof body.displayName === "string" ? body.displayName.trim().slice(0, 80) : "") ||
        (token.name as string | undefined) ||
        email.split("@")[0] ||
        "O'quvchi";
      await ref.set({
        uid: token.uid,
        email,
        displayName,
        role,
        isFounder,
        bio: "",
        createdAt: now,
        lastLoginAt: now,
        ...consent,
      });
    } else {
      const data = snap.data()!;
      role = (data.role as Role) ?? "student";
      const update: Record<string, unknown> = { lastLoginAt: now, email, ...consent };
      if (isFounder && (role !== "admin" || !data.isFounder)) {
        role = "admin";
        update.role = "admin";
        update.isFounder = true;
      }
      await ref.update(update);
    }

    let claimsUpdated = false;
    if (token.role !== role) {
      await adminAuth().setCustomUserClaims(token.uid, { role });
      claimsUpdated = true;
      if (isFounder) await audit(token, "founder.bootstrap", "users", token.uid, `Asoschi admin roli berildi: ${email}`);
    }

    return Response.json({ role, isFounder, claimsUpdated });
  } catch (e) {
    return errorResponse(e);
  }
}
