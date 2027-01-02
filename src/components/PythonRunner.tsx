"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Play, RotateCcw, Square } from "lucide-react";
import { runPython, type RunResult } from "@/lib/python";
import { InlineCode } from "./InlineCode";

/** Telefon klaviaturasi qo'yadigan "aqlli" qo'shtirnoqlar Python'da xato beradi */
const straighten = (s: string) => s.replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");

/**
 * Sahifaning o'zida ishlaydigan Python muharriri. `storageKey` berilsa, yozilgan kod shu brauzerda saqlanadi.
 */
export function PythonRunner({
  code: initial,
  autoRun = false,
  storageKey,
  label = "Kod muharriri",
  minRows = 3,
  inputHint = "Javobni yozing",
}: {
  code: string;
  autoRun?: boolean;
  storageKey?: string;
  label?: string;
  minRows?: number;
  /** `input()` kutayotgan paytda maydonda ko'rinadigan namuna */
  inputHint?: string;
}) {
  const id = useId();
  const [code, setCode] = useState(initial);
  const [out, setOut] = useState("");
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState("");
  const answerRef = useRef<((s: string) => void) | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  async function run(src = code) {
    stopRef.current?.();
    setOut("");
    setResult(null);
    setRunning(true);
    const r = runPython(src, {
      onOutput: (t) => setOut((o) => o + t),
      onInput: () =>
        new Promise<string>((resolve) => {
          answerRef.current = resolve;
          setAnswer("");
          setAsking(true);
        }),
    });
    stopRef.current = r.stop;
    const res = await r.done;
    if (stopRef.current !== r.stop) return; // bu orada qayta ishga tushirilgan
    setAsking(false);
    setRunning(false);
    setResult(res);
  }

  useEffect(() => {
    if (storageKey) {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) setCode(saved);
      } catch {}
    }
    if (autoRun && !started.current) {
      started.current = true;
      void run(initial);
    }
    return () => stopRef.current?.();
    // faqat birinchi ochilganda
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (asking) inputRef.current?.focus({ preventScroll: true });
  }, [asking]);

  function change(v: string) {
    setCode(v);
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, v);
    } catch {}
  }

  /** Enter: oldingi qator surilishini saqlaydi, `:` dan keyin 4 ta bo'sh joy qo'shadi */
  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    const t = e.currentTarget;
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      void run();
      return;
    }
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    const line = t.value.slice(0, t.selectionStart).split("\n").pop() ?? "";
    const indent = (/^ */.exec(line)?.[0] ?? "") + (/:\s*(#.*)?$/.test(line) ? "    " : "");
    if (!indent) return;
    e.preventDefault();
    t.setRangeText(`\n${indent}`, t.selectionStart, t.selectionEnd, "end");
    change(t.value);
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    setOut((o) => `${o}${answer}\n`);
    setAsking(false);
    answerRef.current?.(answer);
  }

  const shown = running || out || result;
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-neutral-800 bg-[#0a0a0a] text-slate-100 dark:border-white/10">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        id={id}
        value={code}
        onChange={(e) => change(straighten(e.target.value))}
        onKeyDown={onKeyDown}
        rows={Math.max(minRows, code.split("\n").length)}
        wrap="off"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        className="block w-full resize-none overflow-x-auto bg-transparent p-4 font-mono text-base leading-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#34d399] sm:text-sm"
      />
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-3 py-2">
        {running ? (
          <button type="button" onClick={() => stopRef.current?.()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white/15 px-4 text-sm font-bold hover:bg-white/25">
            <Square className="h-4 w-4" aria-hidden="true" /> To&apos;xtatish
          </button>
        ) : (
          <button type="button" onClick={() => run()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#10b981] px-4 text-sm font-bold text-black hover:bg-[#34d399]">
            <Play className="h-4 w-4" aria-hidden="true" /> Ishga tushirish
          </button>
        )}
        {code !== initial && !running && (
          <button type="button" onClick={() => change(initial)} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm text-white/70 hover:text-white">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Asl holatga qaytarish
          </button>
        )}
      </div>
      {shown && (
        <div className="border-t border-white/10 bg-black px-4 py-3">
          <p className="text-xs text-white/60">Natija</p>
          <pre aria-live="polite" className="!my-0 mt-1 max-h-72 overflow-auto whitespace-pre-wrap !border-0 !bg-transparent !p-0 font-mono text-sm leading-6 text-[#d1fae5] [overflow-wrap:anywhere]">
            {out}
          </pre>
          {running && !out && !asking && <p className="text-sm text-white/60">Ishlayapti...</p>}
          {asking && <p className="text-sm text-white/60">Dastur sizdan ma&apos;lumot kutyapti:</p>}
          {asking && (
            <form onSubmit={send} className="mt-2 flex gap-2">
              <input
                ref={inputRef}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                aria-label="Dastur so'ragan ma'lumot"
                placeholder={inputHint}
                autoComplete="off"
                autoCapitalize="off"
                className="min-h-10 min-w-0 flex-1 rounded-lg border border-white/25 bg-white/5 px-3 font-mono text-base text-white outline-none placeholder:text-white/60 focus:border-[#34d399] sm:text-sm"
              />
              <button type="submit" className="min-h-10 rounded-lg bg-white/15 px-4 text-sm font-bold hover:bg-white/25">
                Kiritish
              </button>
            </form>
          )}
          {result?.status === "ok" && !out && <p className="text-sm text-white/60">Dastur tugadi, lekin ekranga hech narsa chiqarmadi.</p>}
          {result?.status === "stopped" && <p className="mt-1 text-sm text-white/60">To&apos;xtatildi.</p>}
          {result?.status === "error" && (
            <div role="alert" className="mt-1 text-sm">
              <p className="font-mono text-[#ff9a8d]">{result.error}</p>
              {result.hint && (
                <p className="mt-1 text-white/80 [&_code]:bg-white/15">
                  <InlineCode text={result.hint} />
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
