"use client";

import { useState } from "react";
import { Archive, ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2, Undo2, X } from "lucide-react";
import { authedFetch } from "@/components/AuthProvider";
import type { ContentCollection } from "@/lib/schemas";
import type { ContentStatus, LinkItem } from "@/lib/types";

export async function contentAction(body: Record<string, unknown>) {
  return authedFetch("/api/admin/content", { method: "POST", body: JSON.stringify(body) });
}

export function AdminTitle({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {text && <p className="mt-1 text-sm text-muted">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-navy/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`card my-8 w-full ${wide ? "max-w-4xl" : "max-w-xl"}`}>
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-white/10">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-white/10" aria-label="Yopish">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function StringListEditor({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex gap-2">
          <input className="input" value={v} placeholder={placeholder} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
          <button type="button" className="btn-ghost !px-2.5" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="O'chirish">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" className="btn-ghost !py-1.5 text-xs" onClick={() => onChange([...value, ""])}>
        <Plus className="h-3.5 w-3.5" /> Qo&apos;shish
      </button>
    </div>
  );
}

export function LinksEditor({ value, onChange }: { value: LinkItem[]; onChange: (v: LinkItem[]) => void }) {
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1.3fr_auto]">
          <input className="input" placeholder="Nomi" value={v.title} onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} />
          <input className="input" placeholder="https://..." value={v.url} onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
          <button type="button" className="btn-ghost !px-2.5" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="O'chirish">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" className="btn-ghost !py-1.5 text-xs" onClick={() => onChange([...value, { title: "", url: "" }])}>
        <Plus className="h-3.5 w-3.5" /> Havola qo&apos;shish
      </button>
    </div>
  );
}

/** Nashr qilish / qoralamaga qaytarish / arxivlash / o'chirish tugmalari */
export function StatusActions({
  collection,
  id,
  status,
  onDone,
}: {
  collection: ContentCollection;
  id: string;
  status: ContentStatus;
  onDone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  async function run(body: Record<string, unknown>, confirmText?: string) {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    try {
      await contentAction({ collection, id, ...body });
      onDone();
    } catch (e) {
      window.alert(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  const cls = "rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-navy disabled:opacity-40 dark:hover:bg-white/10 dark:hover:text-white";
  return (
    <div className="flex items-center gap-0.5">
      {status !== "published" && status !== "archived" && (
        <button disabled={busy} className={cls} title="Nashr qilish" onClick={() => run({ action: "setStatus", status: "published" })}>
          <Eye className="h-4 w-4" />
        </button>
      )}
      {status === "published" && (
        <button disabled={busy} className={cls} title="Nashrdan olish (qoralama)" onClick={() => run({ action: "setStatus", status: "draft" })}>
          <EyeOff className="h-4 w-4" />
        </button>
      )}
      {status !== "archived" ? (
        <button disabled={busy} className={cls} title="Arxivlash" onClick={() => run({ action: "setStatus", status: "archived" }, "Arxivlansinmi? O'quvchilar uni ko'rmaydi.")}>
          <Archive className="h-4 w-4" />
        </button>
      ) : (
        <>
          <button disabled={busy} className={cls} title="Arxivdan chiqarish" onClick={() => run({ action: "setStatus", status: "draft" })}>
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            disabled={busy}
            className={`${cls} hover:!text-red-600`}
            title="Butunlay o'chirish"
            onClick={() => run({ action: "delete" }, "Butunlay o'chirilsinmi? Bu amalni qaytarib bo'lmaydi.")}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );
}

export function ReorderButtons<T extends { id: string; order: number }>({
  collection,
  items,
  index,
  onDone,
}: {
  collection: ContentCollection;
  items: T[];
  index: number;
  onDone: () => void;
}) {
  async function move(dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= items.length) return;
    const arr = [...items];
    [arr[index], arr[j]] = [arr[j], arr[index]];
    try {
      await contentAction({ action: "reorder", collection, items: arr.map((it, k) => ({ id: it.id, order: k + 1 })) });
      onDone();
    } catch (e) {
      window.alert(e instanceof Error ? e.message : String(e));
    }
  }
  const cls = "rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy disabled:opacity-30 dark:hover:bg-white/10";
  return (
    <div className="flex flex-col">
      <button className={cls} disabled={index === 0} onClick={() => move(-1)} aria-label="Yuqoriga"><ArrowUp className="h-3.5 w-3.5" /></button>
      <button className={cls} disabled={index === items.length - 1} onClick={() => move(1)} aria-label="Pastga"><ArrowDown className="h-3.5 w-3.5" /></button>
    </div>
  );
}

export function StatusFilter({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select className="input !w-auto" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Holat">
      <option value="">Barcha holatlar</option>
      <option value="published">Nashr etilgan</option>
      <option value="draft">Qoralama</option>
      <option value="review">Ko&apos;rib chiqishda</option>
      <option value="archived">Arxivlangan</option>
    </select>
  );
}

export function SaveBar({ busy, error, onCancel, children }: { busy: boolean; error?: string; onCancel?: () => void; children?: React.ReactNode }) {
  return (
    <div className="space-y-3 pt-2">
      {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
      <div className="flex flex-wrap justify-end gap-2">
        {onCancel && <button type="button" className="btn-ghost" onClick={onCancel}>Bekor qilish</button>}
        {children ?? <button className="btn-primary" disabled={busy}>{busy ? "Saqlanmoqda..." : "Saqlash"}</button>}
      </div>
    </div>
  );
}
