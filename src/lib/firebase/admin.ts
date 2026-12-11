import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

/**
 * Firebase Admin SDK faqat serverda ishlaydi.
 * Kalit FIREBASE_SERVICE_ACCOUNT_KEY muhit o'zgaruvchisida base64 ko'rinishida saqlanadi.
 */
let app: App | null = null;

export function adminConfigured(): boolean {
  return Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
}

function getAdminApp(): App {
  if (app) return app;
  if (getApps().length) {
    app = getApps()[0]!;
    return app;
  }
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY o'rnatilmagan");
  let json: string = raw.trim();
  if (!json.startsWith("{")) json = Buffer.from(json, "base64").toString("utf8");
  const sa = JSON.parse(json);
  app = initializeApp({ credential: cert(sa), projectId: sa.project_id });
  return app;
}

export const adminAuth = () => getAuth(getAdminApp());
export const adminDb = () => getFirestore(getAdminApp());

export function founderEmails(): string[] {
  return [process.env.FOUNDER_ADMIN_EMAIL_1, process.env.FOUNDER_ADMIN_EMAIL_2]
    .map((e) => (e ?? "").trim().toLowerCase())
    .filter(Boolean);
}
