import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { errorResponse, HttpError, roleOf, verifyRequest } from "@/lib/server/auth";

export const runtime = "nodejs";

/** Foydalanuvchiga tegishli yozuvlar turadigan kolleksiyalar (hammasida `userId` bor) */
const OWNED = ["enrollments", "lessonProgress", "quizAttempts"];

/** O'quvchi o'z hisobini butunlay o'chiradi: avval ma'lumotlar, oxirida kirish hisobi */
export async function DELETE(req: Request) {
  try {
    const token = await verifyRequest(req);
    const body = (await req.json().catch(() => ({}))) as { email?: string };
    if (!token.email || body.email?.trim().toLowerCase() !== token.email.toLowerCase())
      throw new HttpError(400, "Tasdiqlash uchun hisobingiz emailini to'g'ri yozing");
    const db = adminDb();
    const ref = db.collection("users").doc(token.uid);
    if (roleOf(token) === "admin" || (await ref.get()).data()?.isFounder)
      throw new HttpError(403, "Administrator hisobini bu yerda o'chirib bo'lmaydi");

    for (const name of OWNED) {
      for (;;) {
        const snap = await db.collection(name).where("userId", "==", token.uid).limit(400).get();
        if (snap.empty) break;
        const batch = db.batch();
        snap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }
    }
    await ref.delete();
    await adminAuth().deleteUser(token.uid);
    return Response.json({ ok: true });
  } catch (e) {
    return errorResponse(e);
  }
}
