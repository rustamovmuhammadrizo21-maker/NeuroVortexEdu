import "server-only";
import type { DecodedIdToken } from "firebase-admin/auth";
import { adminAuth, adminConfigured } from "@/lib/firebase/admin";
import type { Role } from "@/lib/types";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function verifyRequest(req: Request): Promise<DecodedIdToken> {
  if (!adminConfigured()) throw new HttpError(503, "Server sozlanmagan (FIREBASE_SERVICE_ACCOUNT_KEY yo'q)");
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new HttpError(401, "Avtorizatsiya talab qilinadi");
  try {
    // checkRevoked: bloklangan foydalanuvchilar tokeni ham rad etiladi
    return await adminAuth().verifyIdToken(token, true);
  } catch {
    throw new HttpError(401, "Token yaroqsiz yoki muddati o'tgan");
  }
}

export function roleOf(token: DecodedIdToken): Role {
  const r = token.role;
  return r === "admin" || r === "contributor" ? r : "student";
}

export async function requireRole(req: Request, roles: Role[]): Promise<DecodedIdToken> {
  const token = await verifyRequest(req);
  if (!roles.includes(roleOf(token))) throw new HttpError(403, "Bu amal uchun ruxsat yo'q");
  if (roleOf(token) === "admin" && !token.email_verified) {
    throw new HttpError(403, "Admin email manzili tasdiqlanmagan");
  }
  return token;
}

export function errorResponse(e: unknown): Response {
  if (e instanceof HttpError) return Response.json({ error: e.message }, { status: e.status });
  console.error(e);
  const msg = e instanceof Error ? e.message : "Noma'lum xato";
  return Response.json({ error: `Server xatosi: ${msg}` }, { status: 500 });
}
