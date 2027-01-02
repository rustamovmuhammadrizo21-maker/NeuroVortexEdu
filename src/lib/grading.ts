import type { AnswerKey, PublicQuestion } from "./types";

export function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[‘’ʻʼ`´]/g, "'")
    .replace(/[^\p{L}\p{N}'.+\-*/^() ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    // gap oxiridagi nuqta va shu kabi belgilar javob mazmuniga ta'sir qilmaydi
    .replace(/[.!?,;:]+$/u, "")
    .trim();
}

/** Faqat belgidan iborat javoblar (`!=`, `#`) normallashtirishda yo'qoladi, ular aynan solishtiriladi */
export function sameAnswer(a: string, b: string): boolean {
  if (/[\p{L}\p{N}]/u.test(a + b)) return normalizeAnswer(a) === normalizeAnswer(b);
  const raw = (s: string) => s.replace(/[\s"'`]/g, "");
  return raw(a) !== "" && raw(a) === raw(b);
}

export interface QuestionResult {
  questionId: string;
  correct: boolean;
  given: number | string | null;
  correctAnswer: string;
  explanation: string;
}

export function gradeQuiz(
  questions: PublicQuestion[],
  keys: Record<string, AnswerKey>,
  answers: Record<string, unknown>,
) {
  const results: QuestionResult[] = questions.map((q) => {
    const key = keys[q.id];
    const given = answers[q.id];
    if (!key) return { questionId: q.id, correct: false, given: null, correctAnswer: "", explanation: "" };
    if (q.type === "short_answer") {
      const g = typeof given === "string" ? given : "";
      const accepted = key.acceptedAnswers ?? [];
      const ok = g.trim() !== "" && accepted.some((a) => sameAnswer(a, g));
      return {
        questionId: q.id,
        correct: ok,
        given: g || null,
        correctAnswer: accepted[0] ?? "",
        explanation: key.explanation,
      };
    }
    const opts = q.type === "true_false" ? ["To'g'ri", "Noto'g'ri"] : q.options;
    const gi = typeof given === "number" && Number.isInteger(given) ? given : null;
    return {
      questionId: q.id,
      correct: gi !== null && gi === key.correctIndex,
      given: gi,
      correctAnswer: key.correctIndex !== undefined ? (opts[key.correctIndex] ?? "") : "",
      explanation: key.explanation,
    };
  });
  const score = results.filter((r) => r.correct).length;
  const total = questions.length;
  return { results, score, total, percent: total ? Math.round((score / total) * 100) : 0 };
}
