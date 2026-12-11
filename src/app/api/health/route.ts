export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function categorize(msg: string): string {
  if (/JSON|Unexpected token|Unexpected end/i.test(msg)) return "kalit matni noto'g'ri formatda (to'liq JSON emas)";
  if (/private key|PEM|DECODER|asn1|credential/i.test(msg)) return "kalitdagi private_key yaroqsiz";
  if (/PERMISSION_DENIED/i.test(msg)) return "ruxsat yo'q (boshqa loyiha kaliti?)";
  if (/NOT_FOUND/i.test(msg)) return "Firestore bazasi topilmadi";
  if (/Cannot find module|MODULE_NOT_FOUND/i.test(msg)) return "server modul yuklanmadi";
  return "noma'lum";
}

/**
 * Ochiq diagnostika: faqat "bor/yo'q" holatlari va xato toifasi.
 * Maxfiy qiymatlar (kalit, emaillar) hech qachon qaytarilmaydi.
 */
export async function GET() {
  const raw = (process.env.FIREBASE_SERVICE_ACCOUNT_KEY ?? "").trim();
  const result: Record<string, unknown> = {
    serviceAccountKeySet: Boolean(raw),
    serviceAccountKeyLength: raw.length,
    serviceAccountKeyStartsWith: raw ? raw[0] : null,
    founderEmail1Set: Boolean(process.env.FOUNDER_ADMIN_EMAIL_1?.trim()),
    founderEmail2Set: Boolean(process.env.FOUNDER_ADMIN_EMAIL_2?.trim()),
    publicFirebaseConfig: Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID),
  };
  if (raw) {
    // JSON tuzilishini alohida tekshirish (qiymatlarni chiqarmasdan)
    try {
      const json = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
      const sa = JSON.parse(json);
      result.keyJson = "ok";
      result.keyHasPrivateKey = typeof sa.private_key === "string" && sa.private_key.includes("BEGIN PRIVATE KEY");
      result.keyProjectMatches = sa.project_id === process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    } catch {
      result.keyJson = "error: JSON o'qilmadi";
    }
    try {
      const { adminDb } = await import("@/lib/firebase/admin");
      await adminDb().collection("academies").limit(1).get();
      result.adminSdk = "ok";
    } catch (e) {
      const msg = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
      result.adminSdk = `error: ${categorize(msg)}`;
      result.modules = [...new Set([...msg.matchAll(/node_modules\/((?:@[^/\s]+\/)?[^/\s]+)/g)].map((m) => m[1]))];
      result.nodeVersion = process.version;
      // Kalitga o'xshash uzun qatorlar va emaillar olib tashlanadi
      result.adminSdkDetail = msg
        .replace(/-----BEGIN[\s\S]*?-----END[^-]*-----/g, "[REDACTED]")
        .replace(/[A-Za-z0-9+/=_-]{40,}/g, "[REDACTED]")
        .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[EMAIL]")
        .slice(0, 400);
    }
  }
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
