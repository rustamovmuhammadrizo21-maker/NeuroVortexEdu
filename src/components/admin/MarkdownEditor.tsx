"use client";

import { useRef, useState } from "react";
import { Bold, Code, Columns2, Eye, Heading2, Heading3, ImageIcon, Italic, Link2, List, ListOrdered, Pencil, Quote, Sigma, Table } from "lucide-react";
import { Markdown } from "@/components/Markdown";

const SNIPPETS = {
  h2: { before: "\n## ", after: "\n", ph: "Sarlavha" },
  h3: { before: "\n### ", after: "\n", ph: "Kichik sarlavha" },
  bold: { before: "**", after: "**", ph: "qalin matn" },
  italic: { before: "*", after: "*", ph: "kursiv" },
  ul: { before: "\n- ", after: "", ph: "ro'yxat elementi" },
  ol: { before: "\n1. ", after: "", ph: "birinchi qadam" },
  quote: { before: "\n> ", after: "\n", ph: "Muhim eslatma" },
  code: { before: "\n```python\n", after: "\n```\n", ph: "print('Salom, dunyo!')" },
  math: { before: "$", after: "$", ph: "a^2 + b^2 = c^2" },
  link: { before: "[", after: "](https://)", ph: "havola matni" },
  image: { before: "![", after: "](https://...rasm.png)", ph: "rasm tavsifi" },
  table: { before: "\n| Ustun 1 | Ustun 2 |\n| --- | --- |\n| ", after: " | qiymat |\n", ph: "qiymat" },
} as const;

/** Markdown muharriri: asboblar paneli + jonli ko'rinish (sarlavha, ro'yxat, jadval, kod, formula, rasm) */
export function MarkdownEditor({ value, onChange, minRows = 18, label }: { value: string; onChange: (v: string) => void; minRows?: number; label?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [mode, setMode] = useState<"write" | "split" | "preview">("split");

  function insert(key: keyof typeof SNIPPETS) {
    const ta = ref.current;
    if (!ta) return;
    const s = SNIPPETS[key];
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const sel = value.slice(start, end) || s.ph;
    const next = value.slice(0, start) + s.before + sel + s.after + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      ta.focus();
      const pos = start + s.before.length;
      ta.setSelectionRange(pos, pos + sel.length);
    });
  }

  const tools: [keyof typeof SNIPPETS, typeof Bold, string][] = [
    ["h2", Heading2, "Sarlavha"],
    ["h3", Heading3, "Kichik sarlavha"],
    ["bold", Bold, "Qalin"],
    ["italic", Italic, "Kursiv"],
    ["ul", List, "Ro'yxat"],
    ["ol", ListOrdered, "Raqamli ro'yxat"],
    ["quote", Quote, "Iqtibos"],
    ["table", Table, "Jadval"],
    ["code", Code, "Kod bloki"],
    ["math", Sigma, "Formula (LaTeX)"],
    ["link", Link2, "Havola"],
    ["image", ImageIcon, "Rasm"],
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-white/15">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-light px-2 py-1.5 dark:border-white/10 dark:bg-navy">
        {label && <span className="mr-2 text-xs font-semibold text-muted">{label}</span>}
        {tools.map(([k, I, t]) => (
          <button key={k} type="button" title={t} aria-label={t} onClick={() => insert(k)} disabled={mode === "preview"} className="rounded-md p-1.5 text-slate-600 hover:bg-white hover:text-navy disabled:opacity-30 dark:text-slate-300 dark:hover:bg-white/10">
            <I className="h-4 w-4" />
          </button>
        ))}
        <div className="ml-auto flex rounded-lg bg-white p-0.5 dark:bg-surface">
          {([["write", Pencil, "Yozish"], ["split", Columns2, "Yonma-yon"], ["preview", Eye, "Ko'rish"]] as const).map(([m, I, t]) => (
            <button key={m} type="button" onClick={() => setMode(m)} title={t} className={`rounded-md px-2 py-1 text-xs ${mode === m ? "bg-electric text-white" : "text-slate-500"}`}>
              <I className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>
      <div className={`grid ${mode === "split" ? "lg:grid-cols-2" : ""}`}>
        {mode !== "preview" && (
          <textarea
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={minRows}
            spellCheck={false}
            className="w-full resize-y bg-white p-4 font-mono text-[13px] leading-6 text-navy outline-none dark:bg-navy dark:text-slate-100"
            placeholder="## Ta'rif&#10;&#10;Matnni Markdown formatida yozing..."
          />
        )}
        {mode !== "write" && (
          <div className="max-h-[70vh] overflow-y-auto border-slate-200 bg-white p-5 lg:border-l dark:border-white/10 dark:bg-surface" aria-label="Jonli ko'rinish">
            {value.trim() ? <Markdown>{value}</Markdown> : <p className="text-sm text-muted">Ko&apos;rinish shu yerda chiqadi.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
