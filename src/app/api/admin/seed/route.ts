import { createHash } from "node:crypto";
import { adminDb } from "@/lib/firebase/admin";
import { HttpError, errorResponse, requireRole } from "@/lib/server/auth";
import { audit } from "@/lib/server/audit";
import { collectionSchemas, type ContentCollection } from "@/lib/schemas";
import { buildSeed } from "@/content/seed";

export const runtime = "nodejs";
export const maxDuration = 60;

type Item = { id: string; status: "draft" | "published"; data: Record<string, unknown> };

/**
 * Boshlang'ich ta'limiy kontentni Firestore'ga yuklaydi — paketli (batch) yozuv bilan, bir necha soniyada.
 * Idempotent va xavfsiz:
 * - yangi hujjatlar yaratiladi;
 * - seed yaratgan va hech kim qo'lda tahrirlamagan (updatedBy === "seed") hujjatlar repozitoriydagi
 *   eng so'nggi holatga sinxronlanadi (matn, tartib va nashr/qoralama holati);
 * - asoschilar tahrirlagan yoki o'zlari yaratgan hujjatlarga umuman tegilmaydi.
 */
export async function POST(req: Request) {
  try {
    const actor = await requireRole(req, ["admin"]);
    const db = adminDb();
    const seed = buildSeed();
    const now = Date.now();

    // Bog'liq maydonlarni seed tuzilmasidan hisoblaymiz (bazadan o'qimasdan)
    const courseAcademy = new Map(seed.courses.map((c) => [c.id, c.data.academyId as string]));
    const moduleCourse = new Map(seed.modules.map((m) => [m.id, m.data.courseId as string]));
    for (const m of seed.modules) m.data.academyId = courseAcademy.get(m.data.courseId as string);
    for (const l of seed.lessons) {
      const courseId = moduleCourse.get(l.data.moduleId as string);
      if (!courseId) throw new HttpError(500, `Seed xatosi: ${l.id} moduli topilmadi`);
      l.data.courseId = courseId;
      l.data.academyId = courseAcademy.get(courseId);
    }
    for (const q of seed.quizzes) q.data.academyId = courseAcademy.get(q.data.courseId as string);

    const groups: [ContentCollection, Item[]][] = [
      ["academies", seed.academies],
      ["courses", seed.courses],
      ["modules", seed.modules],
      ["lessons", seed.lessons],
      ["quizzes", seed.quizzes],
      ["resources", seed.resources],
      ["announcements", seed.announcements],
    ];

    // Validatsiya — server sxemalari bilan
    for (const [col, items] of groups) {
      for (const it of items) {
        const r = collectionSchemas[col].safeParse(it.data);
        if (!r.success) throw new HttpError(500, `Seed validatsiya xatosi ${col}/${it.id}: ${r.error.issues[0]?.message}`);
      }
    }

    // Mavjud hujjatlarni bitta so'rov bilan olamiz (har bir kolleksiya uchun)
    const existing = new Map<string, Map<string, FirebaseFirestore.DocumentData>>();
    await Promise.all(
      groups.map(async ([col, items]) => {
        const refs = items.map((it) => db.collection(col).doc(it.id));
        const snaps = refs.length ? await db.getAll(...refs) : [];
        existing.set(col, new Map(snaps.filter((s) => s.exists).map((s) => [s.id, s.data()!])));
      }),
    );

    const writer = db.bulkWriter();
    const counts: Record<string, { created: number; updated: number; skipped: number }> = {};

    // Viktorina: to'g'ri javoblar alohida, faqat admin o'qiy oladigan kolleksiyaga
    function splitQuiz(data: Record<string, unknown>) {
      const qs = data.questions as Array<Record<string, unknown>>;
      const answers: Record<string, unknown> = {};
      const questions = qs.map((q) => {
        answers[q.id as string] = {
          explanation: q.explanation ?? "",
          ...(q.type === "short_answer" ? { acceptedAnswers: q.acceptedAnswers ?? [] } : { correctIndex: q.correctIndex ?? 0 }),
        };
        return { id: q.id, type: q.type, prompt: q.prompt, options: q.type === "short_answer" ? [] : q.options };
      });
      return { publicData: { ...data, questions }, answers };
    }

    for (const [col, items] of groups) {
      const c = (counts[col] = { created: 0, updated: 0, skipped: 0 });
      const ex = existing.get(col)!;
      for (const it of items) {
        const ref = db.collection(col).doc(it.id);
        const prev = ex.get(it.id);
        const seedHash = createHash("sha1").update(JSON.stringify([it.status, it.data])).digest("hex");

        if (prev) {
          const untouched = prev.createdBy === "seed" && prev.updatedBy === "seed";
          if (!untouched || prev.seedHash === seedHash) {
            c.skipped++;
            continue;
          }
        }

        let data: Record<string, unknown> = { ...it.data };
        if (col === "quizzes") {
          const { publicData, answers } = splitQuiz(data);
          data = publicData;
          writer.set(db.collection("quizKeys").doc(it.id), { answers, status: it.status, updatedAt: now });
        }
        writer.set(ref, {
          ...data,
          status: it.status,
          seedHash,
          createdAt: prev?.createdAt ?? now,
          updatedAt: now,
          createdBy: "seed",
          updatedBy: "seed",
          ...(col === "announcements" && it.status === "published" ? { publishedAt: prev?.publishedAt ?? now } : {}),
        });
        if (prev) c.updated++;
        else c.created++;
      }
    }
    await writer.close();

    const summary = Object.entries(counts)
      .map(([k, v]) => `${k}: +${v.created}${v.updated ? `, yangilandi ${v.updated}` : ""}${v.skipped ? `, o'zgarmagan ${v.skipped}` : ""}`)
      .join("; ");
    await audit(actor, "seed.run", "-", "-", `Boshlang'ich kontent: ${summary}`);
    return Response.json({ ok: true, counts: Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, v.created + v.updated])), summary });
  } catch (e) {
    return errorResponse(e);
  }
}
