import "server-only";
import type { DecodedIdToken } from "firebase-admin/auth";
import { adminDb } from "@/lib/firebase/admin";
import { HttpError } from "./auth";
import { audit } from "./audit";
import type { ContentCollection } from "@/lib/schemas";
import type { ContentStatus } from "@/lib/types";

function slugify(s: string): string {
  const base = s
    .toLowerCase()
    .replace(/[‘’ʻʼ'`]/g, "")
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base.length >= 2 ? base : `item-${Date.now().toString(36)}`;
}

interface SaveArgs {
  actor: DecodedIdToken | null; // null = tizim (seed)
  isAdmin: boolean;
  collection: ContentCollection;
  action: "create" | "update";
  id?: string;
  status?: ContentStatus;
  data: Record<string, unknown>;
  skipAudit?: boolean;
  /** seed uchun: mavjud hujjatni qayta yozmaslik */
  onlyIfMissing?: boolean;
}

/** Ota-ona hujjatlardan bog'liq maydonlarni (academyId, courseId) oladi va validatsiya qiladi */
async function resolveParents(collection: ContentCollection, data: Record<string, unknown>) {
  const db = adminDb();
  const get = async (col: string, id: unknown) => {
    if (typeof id !== "string" || !id) return null;
    const s = await db.collection(col).doc(id).get();
    if (!s.exists) throw new HttpError(400, `${col}/${id} topilmadi`);
    return s.data()!;
  };
  if (collection === "courses") await get("academies", data.academyId);
  if (collection === "modules") {
    const course = await get("courses", data.courseId);
    data.academyId = course!.academyId;
  }
  if (collection === "lessons") {
    const mod = await get("modules", data.moduleId);
    data.courseId = mod!.courseId;
    data.academyId = mod!.academyId;
  }
  if (collection === "quizzes") {
    const course = await get("courses", data.courseId);
    data.academyId = course!.academyId;
    if (data.lessonId) await get("lessons", data.lessonId);
  }
  if (collection === "resources" && data.academyId) await get("academies", data.academyId);
}

export async function saveContent(args: SaveArgs): Promise<string> {
  const { actor, isAdmin, collection, action } = args;
  const db = adminDb();
  const data = { ...args.data };
  await resolveParents(collection, data);

  // Testlar: to'g'ri javoblar alohida, faqat adminlar o'qiy oladigan quizKeys kolleksiyasiga yoziladi
  let quizKey: Record<string, unknown> | null = null;
  if (collection === "quizzes") {
    const qs = data.questions as Array<Record<string, unknown>>;
    const ids = new Set<string>();
    for (const q of qs) {
      if (ids.has(q.id as string)) throw new HttpError(400, `Savol ID takrorlangan: ${q.id}`);
      ids.add(q.id as string);
    }
    quizKey = {};
    data.questions = qs.map((q) => {
      quizKey![q.id as string] = {
        explanation: q.explanation ?? "",
        ...(q.type === "short_answer"
          ? { acceptedAnswers: q.acceptedAnswers ?? [] }
          : { correctIndex: q.correctIndex ?? 0 }),
      };
      return {
        id: q.id,
        type: q.type,
        prompt: q.prompt,
        options: q.type === "true_false" ? ["To'g'ri", "Noto'g'ri"] : q.type === "short_answer" ? [] : q.options,
      };
    });
  }

  const now = Date.now();
  const actorUid = args.onlyIfMissing ? "seed" : (actor?.uid ?? "system");
  let id = args.id;
  let finalStatus: ContentStatus = args.status ?? "draft";

  if (action === "create") {
    id = id ?? slugify(String(data.title ?? collection));
    const ref = db.collection(collection).doc(id);
    const existing = await ref.get();
    if (existing.exists) {
      if (args.onlyIfMissing) {
        // Seed: avval darsi yo'q bo'lgani uchun qoralama qolgan kurs/modul endi darsli bo'lsa — nashr qilinadi.
        // Admin qo'lda nashrdan olgan yoki arxivlagan elementlarga tegilmaydi (faqat seed yaratgan qoralamalar).
        const prev = existing.data()!;
        if (args.status === "published" && prev.status === "draft" && prev.createdBy === "seed") {
          await ref.update({ status: "published", updatedAt: Date.now() });
        }
        return id;
      }
      if (!args.id) id = `${id}-${now.toString(36).slice(-4)}`;
      else throw new HttpError(409, `"${id}" ID bilan element allaqachon mavjud`);
    }
    const status: ContentStatus = args.status ?? "draft";
    const doc: Record<string, unknown> = {
      ...data,
      status,
      createdAt: now,
      updatedAt: now,
      createdBy: actorUid,
      updatedBy: actorUid,
    };
    if (collection === "lessons" && !isAdmin) doc.authorId = actorUid;
    if (collection === "announcements" && status === "published") doc.publishedAt = now;
    await db.collection(collection).doc(id).set(doc);
  } else {
    const ref = db.collection(collection).doc(id!);
    const snap = await ref.get();
    if (!snap.exists) throw new HttpError(404, "Topilmadi");
    const prev = snap.data()!;
    finalStatus = args.status ?? (prev.status as ContentStatus);
    if (!isAdmin) {
      if (prev.authorId !== actorUid) throw new HttpError(403, "Faqat o'z darsingizni tahrirlay olasiz");
      if (prev.status === "published") throw new HttpError(403, "Nashr etilgan darsni faqat admin tahrirlaydi");
    }
    const patch: Record<string, unknown> = { ...data, updatedAt: now, updatedBy: actorUid };
    if (args.status) patch.status = args.status;
    if (args.status === "published" && collection === "announcements" && !prev.publishedAt) patch.publishedAt = now;
    await ref.set(patch, { merge: true });
  }

  if (quizKey) {
    await db
      .collection("quizKeys")
      .doc(id!)
      .set({ answers: quizKey, status: finalStatus, updatedAt: now });
  }

  if (actor && !args.skipAudit) {
    await audit(actor, `${collection}.${action}`, collection, id!, `"${String(data.title ?? id)}"${args.status ? ` (${args.status})` : ""}`);
  }
  return id!;
}
