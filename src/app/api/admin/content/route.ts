import { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { HttpError, errorResponse, requireRole, roleOf } from "@/lib/server/auth";
import { audit } from "@/lib/server/audit";
import { CONTENT_COLLECTIONS, collectionSchemas, idSchema, statusSchema, type ContentCollection } from "@/lib/schemas";
import { saveContent } from "@/lib/server/content";

export const runtime = "nodejs";

const bodySchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("create"),
    collection: z.enum(CONTENT_COLLECTIONS as [ContentCollection, ...ContentCollection[]]),
    id: idSchema.optional(),
    status: statusSchema.optional(),
    data: z.record(z.string(), z.unknown()),
  }),
  z.object({
    action: z.literal("update"),
    collection: z.enum(CONTENT_COLLECTIONS as [ContentCollection, ...ContentCollection[]]),
    id: idSchema,
    status: statusSchema.optional(),
    data: z.record(z.string(), z.unknown()),
  }),
  z.object({
    action: z.literal("setStatus"),
    collection: z.enum(CONTENT_COLLECTIONS as [ContentCollection, ...ContentCollection[]]),
    id: idSchema,
    status: statusSchema,
  }),
  z.object({
    action: z.literal("reorder"),
    collection: z.enum(CONTENT_COLLECTIONS as [ContentCollection, ...ContentCollection[]]),
    items: z.array(z.object({ id: idSchema, order: z.number().int().min(0).max(10000) })).max(500),
  }),
  z.object({
    action: z.literal("delete"),
    collection: z.enum(CONTENT_COLLECTIONS as [ContentCollection, ...ContentCollection[]]),
    id: idSchema,
  }),
]);

export async function POST(req: Request) {
  try {
    const actor = await requireRole(req, ["admin", "contributor"]);
    const isAdmin = roleOf(actor) === "admin";
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new HttpError(400, parsed.error.issues.map((i) => i.message).join("; "));
    const body = parsed.data;
    const db = adminDb();

    // Muallif (contributor) faqat dars yaratib/tahrirlab, ko'rib chiqishga yubora oladi
    if (!isAdmin) {
      if (body.collection !== "lessons" || !(body.action === "create" || body.action === "update")) {
        throw new HttpError(403, "Mualliflar faqat dars qoralamalarini yozishi mumkin");
      }
      if (body.status && !["draft", "review"].includes(body.status)) {
        throw new HttpError(403, "Nashr qilish faqat adminlar uchun");
      }
    }

    switch (body.action) {
      case "create":
      case "update": {
        const schema = collectionSchemas[body.collection];
        const data = schema.safeParse(body.data);
        if (!data.success) {
          throw new HttpError(400, data.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
        }
        const id = await saveContent({
          actor,
          isAdmin,
          collection: body.collection,
          action: body.action,
          id: body.id,
          status: body.status,
          data: data.data as Record<string, unknown>,
        });
        return Response.json({ ok: true, id });
      }
      case "setStatus": {
        const ref = db.collection(body.collection).doc(body.id);
        const snap = await ref.get();
        if (!snap.exists) throw new HttpError(404, "Topilmadi");
        const doc = snap.data()!;
        if (body.status === "published" && body.collection === "lessons") {
          if ((doc.content ?? "").trim().length < 200 || !(doc.summary ?? "").trim()) {
            throw new HttpError(400, "Bo'sh darsni nashr qilib bo'lmaydi: kirish va kamida 200 belgili matn kerak");
          }
        }
        const patch: Record<string, unknown> = {
          status: body.status,
          updatedAt: Date.now(),
          updatedBy: actor.uid,
        };
        if (body.status === "published" && body.collection === "announcements" && !doc.publishedAt) {
          patch.publishedAt = Date.now();
        }
        await ref.update(patch);
        if (body.collection === "quizzes") await db.collection("quizKeys").doc(body.id).set({ status: body.status }, { merge: true });
        await audit(actor, `${body.collection}.status`, body.collection, body.id, `"${doc.title}" → ${body.status}`);
        return Response.json({ ok: true });
      }
      case "reorder": {
        const batch = db.batch();
        for (const it of body.items) {
          batch.update(db.collection(body.collection).doc(it.id), { order: it.order, updatedAt: Date.now() });
        }
        await batch.commit();
        await audit(actor, `${body.collection}.reorder`, body.collection, "-", `${body.items.length} ta element tartibi o'zgardi`);
        return Response.json({ ok: true });
      }
      case "delete": {
        // Ta'limiy kontent avval arxivlanadi; faqat arxivdagi element butunlay o'chiriladi
        const ref = db.collection(body.collection).doc(body.id);
        const snap = await ref.get();
        if (!snap.exists) throw new HttpError(404, "Topilmadi");
        if (snap.data()!.status !== "archived") {
          throw new HttpError(400, "Avval arxivlang. Faqat arxivlangan kontentni butunlay o'chirish mumkin");
        }
        const child: Partial<Record<ContentCollection, [string, string]>> = {
          academies: ["courses", "academyId"],
          courses: ["modules", "courseId"],
          modules: ["lessons", "moduleId"],
        };
        const c = child[body.collection];
        if (c) {
          const kids = await db.collection(c[0]).where(c[1], "==", body.id).limit(1).get();
          if (!kids.empty) throw new HttpError(400, "Ichida boshqa elementlar bor. Avval ularni ko'chiring yoki o'chiring");
        }
        await ref.delete();
        if (body.collection === "quizzes") await db.collection("quizKeys").doc(body.id).delete();
        await audit(actor, `${body.collection}.delete`, body.collection, body.id, `"${snap.data()!.title}" o'chirildi`);
        return Response.json({ ok: true });
      }
    }
  } catch (e) {
    return errorResponse(e);
  }
}
