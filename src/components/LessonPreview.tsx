"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Clock, X } from "lucide-react";
import { GlowCard } from "./Fx";
import { InlineCode } from "./InlineCode";

export type PreviewQuestion = {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

/**
 * Bosh sahifadagi "dars ichidan ko'rinish": haqiqiy darsdan olingan kod va haqiqiy test savoli.
 * Savolga javob berib ko'rish mumkin — natija va izoh darhol chiqadi (hech narsa saqlanmaydi).
 */
export function LessonPreview({
  href,
  course,
  title,
  minutes,
  code,
  question,
}: {
  href: string;
  course: string;
  title: string;
  minutes: number;
  code: string;
  question: PreviewQuestion;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const right = picked === question.correctIndex;

  return (
    <GlowCard className="!p-0">
      <div className="flex items-center justify-between gap-3 border-b border-black/5 px-6 py-4 text-xs font-semibold text-muted dark:border-white/10">
        <span className="truncate">{course}</span>
        <span className="inline-flex shrink-0 items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {minutes} daqiqa
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-extrabold">{title}</h3>

        <div className="mt-4 overflow-hidden rounded-2xl bg-[#0b0f0d] text-sm ring-1 ring-black/10 dark:ring-white/10">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 font-mono text-[11px] text-white/50">
            <span className="h-2 w-2 rounded-full bg-[#10b981]" /> yechim.py
          </div>
          <pre className="overflow-x-auto px-4 py-3 font-mono leading-relaxed text-[#d1fae5]">
            <code>{code}</code>
          </pre>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-bold">
            <span className="mr-2 rounded-md bg-emerald/10 px-1.5 py-0.5 text-xs text-emerald">Test</span>
            <InlineCode text={question.prompt} />
          </legend>
          <div className="mt-3 grid gap-2">
            {question.options.map((o, k) => {
              const isRight = k === question.correctIndex;
              const state = !answered ? "idle" : isRight ? "right" : k === picked ? "wrong" : "dim";
              return (
                <button
                  key={o}
                  type="button"
                  disabled={answered}
                  onClick={() => setPicked(k)}
                  aria-pressed={k === picked}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left font-mono text-[13px] transition ${
                    state === "idle"
                      ? "border-black/10 hover:border-emerald hover:bg-emerald/5 dark:border-white/12"
                      : state === "right"
                        ? "border-emerald bg-emerald/10 text-emerald"
                        : state === "wrong"
                          ? "border-red-500/60 bg-red-500/10 text-red-600 dark:text-red-400"
                          : "border-black/5 opacity-50 dark:border-white/8"
                  }`}
                >
                  {o}
                  {state === "right" && <Check className="h-4 w-4 shrink-0" aria-label="to'g'ri javob" />}
                  {state === "wrong" && <X className="h-4 w-4 shrink-0" aria-label="noto'g'ri javob" />}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {answered && (
              <p className="mt-3 text-sm text-muted">
                <strong className={right ? "text-emerald" : "text-red-600 dark:text-red-400"}>
                  {right ? "To'g'ri! " : "Unchalik emas. "}
                </strong>
                <InlineCode text={question.explanation} />
              </p>
            )}
          </div>
        </fieldset>

        <Link href={href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald hover:underline">
          Darsni to&apos;liq ochish <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </GlowCard>
  );
}
