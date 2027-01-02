"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { PythonRunner } from "./PythonRunner";

/** Darsdagi kod misoli: avval rangli ko'rinadi, tugma bosilganda shu joyning o'zida muharrirga aylanadi */
export function RunnableCode({ code, children }: { code: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  if (open) return <PythonRunner code={code} autoRun />;
  return (
    <div className="my-4">
      <pre tabIndex={0} className="!my-0 !rounded-b-none">{children}</pre>
      <div className="rounded-b-xl border border-t-0 border-neutral-800 bg-[#0a0a0a] px-3 py-2 dark:border-white/10">
        <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/20">
          <Play className="h-4 w-4 text-[#34d399]" aria-hidden="true" /> Ishga tushirish
        </button>
      </div>
    </div>
  );
}
