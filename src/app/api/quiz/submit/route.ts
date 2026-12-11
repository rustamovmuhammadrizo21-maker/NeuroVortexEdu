import { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { HttpError, errorResponse, roleOf, verifyRequest } from "@/lib/server/auth";
import { gradeQuiz } from "@/lib/grading";
import type { AnswerKey, PublicQuestion } from "@/lib/types";

export const runtime = "nodejs";

const bodySchema = z.object({
  quizId: z.string().regex(/^[a-z0-9][a-z0-9-]{1,80}$/),
  answers: z.record(z.string().max(40), z.union([z.number().int().min(0).max(7), z.string().max(500)])),
});

/** Test javoblari serverda tekshiriladi — to'g'ri javoblar brauzerga oldindan yuborilmaydi */
export async function POST(req: Request) {
  try {
    const token = await verifyRequest(req);
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new HttpError(400, "Noto'g'ri so'rov");
    const { quizId, answers } = parsed.data;
    const db = adminDb();
    const [qs, ks] = await Promise.all([db.collection("quizzes").doc(quizId).get(), db.collection("quizKeys").doc(quizId).get()]);
    if (!qs.exists || !ks.exists) throw new HttpError(404, "Test topilmadi");
    const quiz = qs.data()!;
    if (quiz.status !== "published" && roleOf(token) !== "admin") throw new HttpError(404, "Test topilmadi");

    const questions = quiz.questions as PublicQuestion[];
    const keys = (ks.data()!.answers ?? {}) as Record<string, AnswerKey>;
    const graded = gradeQuiz(questions, keys, answers);
    const passed = graded.percent >= (quiz.passingScore ?? 70);

    const attempt = {
      userId: token.uid,
      quizId,
      quizTitle: quiz.title,
      lessonId: quiz.lessonId ?? null,
      courseId: quiz.courseId,
      academyId: quiz.academyId,
      score: graded.score,
      total: graded.total,
      percent: graded.percent,
      passed,
      answers,
      createdAt: Date.now(),
    };
    const ref = await db.collection("quizAttempts").add(attempt);
    return Response.json({ id: ref.id, ...graded, passed, passingScore: quiz.passingScore ?? 70 });
  } catch (e) {
    return errorResponse(e);
  }
}
