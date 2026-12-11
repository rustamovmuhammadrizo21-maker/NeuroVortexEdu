import { z } from "zod";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { HttpError, errorResponse, requireRole } from "@/lib/server/auth";
import { audit } from "@/lib/server/audit";

export const runtime = "nodejs";

const bodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("setRole"), uid: z.string().min(1).max(128), role: z.enum(["student", "contributor", "admin"]) }),
  z.object({ action: z.literal("setDisabled"), uid: z.string().min(1).max(128), disabled: z.boolean() }),
]);

export async function POST(req: Request) {
  try {
    const actor = await requireRole(req, ["admin"]);
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new HttpError(400, "Noto'g'ri so'rov");
    const body = parsed.data;
    const ref = adminDb().collection("users").doc(body.uid);
    const snap = await ref.get();
    if (!snap.exists) throw new HttpError(404, "Foydalanuvchi topilmadi");
    const target = snap.data()!;
    if (target.isFounder) throw new HttpError(403, "Asoschi adminning roli yoki holatini o'zgartirib bo'lmaydi");
    if (body.uid === actor.uid) throw new HttpError(400, "O'z hisobingizni o'zgartira olmaysiz");

    if (body.action === "setRole") {
      await adminAuth().setCustomUserClaims(body.uid, { role: body.role });
      // Eski tokenlar bekor qilinadi — yangi rol keyingi kirishda kuchga kiradi
      await adminAuth().revokeRefreshTokens(body.uid);
      await ref.update({ role: body.role, updatedAt: Date.now() });
      await audit(actor, "users.setRole", "users", body.uid, `${target.email}: ${target.role} → ${body.role}`);
    } else {
      await adminAuth().updateUser(body.uid, { disabled: body.disabled });
      if (body.disabled) await adminAuth().revokeRefreshTokens(body.uid);
      await ref.update({ disabled: body.disabled, updatedAt: Date.now() });
      await audit(actor, body.disabled ? "users.disable" : "users.enable", "users", body.uid, target.email);
    }
    return Response.json({ ok: true });
  } catch (e) {
    return errorResponse(e);
  }
}
