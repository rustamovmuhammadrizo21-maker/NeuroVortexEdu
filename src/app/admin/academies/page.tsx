"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { AcademyIcon, ACADEMY_ICON_NAMES } from "@/components/AcademyIcon";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, Field, Modal, ReorderButtons, SaveBar, StatusActions, contentAction } from "@/components/admin/kit";
import { ErrorBox, Loading } from "@/components/ui/States";
import type { Academy } from "@/lib/types";

type Form = Omit<Academy, "id" | "status"> & { id?: string };
const EMPTY: Form = { title: "", shortTitle: "", description: "", purpose: "", icon: "GraduationCap", color: "#3989E8", order: 0 };

function AcademyForm({ initial, onClose, onSaved }: { initial?: Academy; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState<Form>(initial ?? EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = { title: f.title, shortTitle: f.shortTitle, description: f.description, purpose: f.purpose, icon: f.icon, color: f.color, order: Number(f.order) || 0 };
      await contentAction(initial ? { action: "update", collection: "academies", id: initial.id, data } : { action: "create", collection: "academies", id: f.id || undefined, data });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title={initial ? "Akademiyani tahrirlash" : "Yangi akademiya"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        {!initial && (
          <Field label="ID (URL uchun, ixtiyoriy)" hint="Masalan: mathematics. Bo'sh qoldirilsa nomdan yaratiladi.">
            <input className="input" value={f.id ?? ""} onChange={(e) => set("id", e.target.value.toLowerCase())} />
          </Field>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nomi"><input className="input" required value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
          <Field label="Qisqa nomi"><input className="input" required value={f.shortTitle} onChange={(e) => set("shortTitle", e.target.value)} /></Field>
        </div>
        <Field label="Tavsif"><textarea className="input min-h-20" value={f.description} onChange={(e) => set("description", e.target.value)} /></Field>
        <Field label="Maqsad"><textarea className="input min-h-20" value={f.purpose} onChange={(e) => set("purpose", e.target.value)} /></Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Belgi">
            <select className="input" value={f.icon} onChange={(e) => set("icon", e.target.value)}>
              {ACADEMY_ICON_NAMES.map((n) => <option key={n}>{n}</option>)}
            </select>
          </Field>
          <Field label="Rang"><input type="color" className="input h-11 !p-1" value={f.color} onChange={(e) => set("color", e.target.value)} /></Field>
          <Field label="Tartib"><input type="number" className="input" value={f.order} onChange={(e) => set("order", Number(e.target.value))} /></Field>
        </div>
        <SaveBar busy={busy} error={error} onCancel={onClose} />
      </form>
    </Modal>
  );
}

export default function AdminAcademies() {
  const { data, error, loading, reload } = useAsync(() => listAll<Academy>("academies"), []);
  const [editing, setEditing] = useState<Academy | "new" | null>(null);

  return (
    <>
      <AdminTitle title="Akademiyalar" text="To'rtta asosiy akademiya va kelajakdagi yangi yo'nalishlar">
        <button className="btn-primary" onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Yangi akademiya</button>
      </AdminTitle>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      <div className="grid gap-3">
        {data?.map((a, i) => (
          <div key={a.id} className="card flex items-center gap-4 p-4">
            <ReorderButtons collection="academies" items={data} index={i} onDone={reload} />
            <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${a.color}22`, color: a.color }}><AcademyIcon name={a.icon} /></div>
            <div className="min-w-0 flex-1">
              <p className="font-bold">{a.title}</p>
              <p className="truncate text-sm text-muted">{a.description}</p>
            </div>
            <StatusBadge s={a.status} />
            <button className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setEditing(a)} title="Tahrirlash"><Pencil className="h-4 w-4" /></button>
            <StatusActions collection="academies" id={a.id} status={a.status} onDone={reload} />
          </div>
        ))}
      </div>
      {editing && (
        <AcademyForm
          initial={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
        />
      )}
    </>
  );
}
