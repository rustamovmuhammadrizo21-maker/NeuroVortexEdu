"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from "lucide-react";
import { authedFetch, useAuth } from "./AuthProvider";
import type { Quiz } from "@/lib/types";

interface Result {
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  passingScore: number;
  results: { questionId: string; correct: boolean; correctAnswer: string; explanation: string }[];
}

export function QuizPlayer({ quiz, onFinished }: { quiz: Quiz; onFinished?: (r: Result) => void }) {
  const { user } = useAuth();
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const answered = quiz.questions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== "").length;

  async function submit() {
    setBusy(true);
    setError("");
    try {
      const r = (await authedFetch("/api/quiz/submit", {
        method: "POST",
        body: JSON.stringify({ quizId: quiz.id, answers }),
      })) as Result;
      setResult(r);
      onFinished?.(r);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  const resFor = (id: string) => result?.results.find((r) => r.questionId === id);

  return (
    <section className="card overflow-hidden" aria-labelledby={`quiz-${quiz.id}`}>
      <div className="flex items-center gap-3 border-b border-slate-200 bg-light px-6 py-4 dark:border-white/10 dark:bg-navy/60">
        <ClipboardCheck className="h-6 w-6 text-electric" />
        <div>
          <h2 id={`quiz-${quiz.id}`} className="text-lg font-bold">{quiz.title}</h2>
          <p className="text-xs text-muted">
            {quiz.questions.length} ta savol · o&apos;tish bali {quiz.passingScore}%
          </p>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {quiz.questions.map((q, i) => {
          const r = resFor(q.id);
          const opts = q.type === "true_false" ? ["To'g'ri", "Noto'g'ri"] : q.options;
          return (
            <fieldset key={q.id} disabled={!!result} className="space-y-2.5">
              <legend className="w-full font-semibold">
                {i + 1}. <PromptText text={q.prompt} />
              </legend>
              {q.type === "short_answer" ? (
                <input
                  className="input max-w-md"
                  placeholder="Javobingiz"
                  value={(answers[q.id] as string) ?? ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                />
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {opts.map((o, oi) => {
                    const chosen = answers[q.id] === oi;
                    return (
                      <label
                        key={oi}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition ${
                          chosen ? "border-electric bg-electric/5" : "border-slate-200 hover:border-slate-300 dark:border-white/10"
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          className="accent-electric"
                          checked={chosen}
                          onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                        />
                        {o}
                      </label>
                    );
                  })}
                </div>
              )}
              {r && (
                <div
                  className={`flex gap-2 rounded-xl p-3 text-sm ${
                    r.correct ? "bg-emerald/10 text-emerald-600 dark:text-emerald" : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"
                  }`}
                >
                  {r.correct ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <XCircle className="h-5 w-5 shrink-0" />}
                  <div>
                    <p className="font-semibold">{r.correct ? "To'g'ri!" : `Noto'g'ri. To'g'ri javob: ${r.correctAnswer}`}</p>
                    {r.explanation && <p className="mt-0.5 text-slate-700 dark:text-slate-300">{r.explanation}</p>}
                  </div>
                </div>
              )}
            </fieldset>
          );
        })}

        {error && <p className="text-sm text-red-600">{error}</p>}

        {result ? (
          <div className={`rounded-2xl p-5 ${result.passed ? "bg-emerald/10" : "bg-amber-50 dark:bg-amber-500/10"}`}>
            <p className="text-2xl font-extrabold">
              {result.score}/{result.total} · {result.percent}%
            </p>
            <p className="mt-1 text-sm">
              {result.passed ? "Tabriklaymiz, testdan o'tdingiz!" : `O'tish uchun ${result.passingScore}% kerak. Darsni qayta ko'rib chiqing.`}
            </p>
            <button
              className="btn-ghost mt-3"
              onClick={() => {
                setResult(null);
                setAnswers({});
              }}
            >
              <RotateCcw className="h-4 w-4" /> Qayta topshirish
            </button>
          </div>
        ) : user ? (
          <button className="btn-primary" onClick={submit} disabled={busy || answered === 0}>
            {busy ? "Tekshirilmoqda..." : `Javoblarni tekshirish (${answered}/${quiz.questions.length})`}
          </button>
        ) : (
          <p className="text-sm text-muted">
            Natijangiz saqlanishi uchun{" "}
            <Link href="/login" className="font-semibold text-electric">
              tizimga kiring
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}

/**
 * Savol matni: `kod` bo'laklari kod ko'rinishida chiqadi.
 * Bo'sh qatordan keyingi qism (masalan, Python kodi) alohida kod blokida, bo'sh joylari saqlangan holda ko'rsatiladi.
 */
function PromptText({ text }: { text: string }) {
  const cut = text.indexOf("\n\n");
  const head = cut === -1 ? text : text.slice(0, cut);
  const code = cut === -1 ? "" : text.slice(cut + 2);
  const parts = head.split(/(`[^`\n]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.length > 2 && p.startsWith("`") && p.endsWith("`") ? (
          <code key={i} className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/10">
            {p.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
      {code && (
        <span className="mt-2 block overflow-x-auto rounded-xl bg-black/5 p-3 font-mono text-sm font-normal whitespace-pre dark:bg-white/10">
          {code}
        </span>
      )}
    </>
  );
}
