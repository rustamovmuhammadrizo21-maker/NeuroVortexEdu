import { adminConfigured, adminDb, founderEmails } from "@/lib/firebase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Ochiq diagnostika: server sozlamalari holati. Hech qanday maxfiy qiymat
 * (kalit, email) qaytarilmaydi — faqat "bor/yo'q" va xato toifasi.
 */
export async function GET() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY ?? "";
  const result: Record<string, unknown> = {
    serviceAccountKeySet: adminConfigured(),
    serviceAccountKeyFormat: !raw ? "missing" : raw.trim().startsWith("{") ? "json" : "base64-or-other",
    founderEmailsCount: founderEmails().length,
    publicFirebaseConfig: Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID),
  };
  if (adminConfigured()) {
    try {
      await adminDb().collection("academies").limit(1).get();
      result.adminSdk = "ok";
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      result.adminSdk = /JSON|Unexpected token|base64/i.test(msg)
        ? "error: kalit matni noto'g'ri formatda (JSON emas)"
        : /private key|PEM|DECODER|credential/i.test(msg)
          ? "error: kalitdagi private_key yaroqsiz"
          : /PERMISSION_DENIED|permission/i.test(msg)
            ? "error: ruxsat yo'q (boshqa loyiha kaliti?)"
            : /NOT_FOUND|database/i.test(msg)
              ? "error: Firestore bazasi topilmadi"
              : "error: noma'lum";
    }
  }
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
