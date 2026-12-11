"use client";

import Link from "next/link";
import { useState } from "react";
import { Layers, Pencil, Plus } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { DifficultyBadge, StatusBadge } from "@/components/ContentBits";
import { AdminTitle, Field, Modal, ReorderButtons, SaveBar, StatusActions, StatusFilter, StringListEditor, contentAction } from "@/components/admin/kit";
import { ImageInput } from "@/components/admin/ImageInput";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Academy, Course, Difficulty } from "@/lib/types";

interface Form {
  id?: string;
  academyId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  difficulty: Difficulty;
  objectives: string[];
  order: number;
}

function CourseForm({ initial, academies, defaultAcademy, onClose, onSaved }: { initial?: Course; academies: Academy[]; defaultAcademy: string; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState<Form>(
    initial
      ? { ...initial, thumbnailUrl: initial.thumbnailUrl ?? "", objectives: initial.objectives ?? [] }
      : { academyId: defaultAcademy || academies[0]?.id || "", title: "", description: "", thumbnailUrl: "", difficulty: "beginner", objectives: [], order: 0 },
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = {
        academyId: f.academyId,
        title: f.title,
        description: f.description,
        thumbnailUrl: f.thumbnailUrl,
        difficulty: f.difficulty,
        objectives: f.objectives.map((o) => o.trim()).filter(Boolean),
        order: Number(f.order) || 0,
      };
      await contentAction(initial ? { action: "update", collection: "courses", id: initial.id, data } : { action: "create", collection: "courses", id: f.id || undefined, data });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title={initial ? "Kursni tahrirlash" : "Yangi kurs"} onClose={onClose} wide>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Akademiya">
            <select className="input" value={f.academyId} onChange={(e) => set("academyId", e.target.value)} required>
              {academies.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
          </Field>
          {!initial && (
            <Field label="ID (ixtiyoriy)" hint="Masalan: ielts-preparation">
              <input className="input" value={f.id ?? ""} onChange={(e) => set("id", e.target.value.toLowerCase())} />
            </Field>
          )}
        </div>
        <Field label="Kurs nomi"><input className="input" required value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
        <Field label="Tavsif"><textarea className="input min-h-24" value={f.description} onChange={(e) => set("description", e.target.value)} /></Field>
        <Field label="Muqova rasmi (ixtiyoriy)"><ImageInput value={f.thumbnailUrl} onChange={(v) => set("thumbnailUrl", v)} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Daraja">
            <select className="input" value={f.difficulty} onChange={(e) => set("difficulty", e.target.value as Difficulty)}>
              <option value="beginner">Boshlang&apos;ich</option>
              <option value="intermediate">O&apos;rta</option>
              <option value="advanced">Yuqori</option>
            </select>
          </Field>
          <Field label="Tartib raqami"><input type="number" className="input" value={f.order} onChange={(e) => set("order", Number(e.target.value))} /></Field>
        </div>
        <Field label="O'quv maqsadlari"><StringListEditor value={f.objectives} onChange={(v) => set("objectives", v)} placeholder="Masalan: Present Simple'ni to'g'ri qo'llash" /></Field>
        <SaveBar busy={busy} error={error} onCancel={onClose} />
      </form>
    </Modal>
  );
}

export default function AdminCourses() {
  const [academy, setAcademy] = useState("");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<Course | "new" | null>(null);
  const { data, error, loading, reload } = useAsync(async () => {
    const [academies, courses] = await Promise.all([listAll<Academy>("academies"), listAll<Course>("courses", academy ? { academyId: academy } : {})]);
    return { academies, courses };
  }, [academy]);

  const list = (data?.courses ?? []).filter((c) => !status || c.status === status);
  const academyName = (id: string) => data?.academies.find((a) => a.id === id)?.shortTitle ?? id;

  return (
    <>
      <AdminTitle title="Kurslar" text="Kurs yaratish, tahrirlash, nashr qilish va arxivlash">
        <button className="btn-primary" onClick={() => setEditing("new")} disabled={!data?.academies.length}><Plus className="h-4 w-4" /> Yangi kurs</button>
      </AdminTitle>
      <div className="mb-5 flex flex-wrap gap-3">
        <select className="input !w-auto" value={academy} onChange={(e) => setAcademy(e.target.value)} aria-label="Akademiya">
          <option value="">Barcha akademiyalar</option>
          {data?.academies.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
        </select>
        <StatusFilter value={status} onChange={setStatus} />
      </div>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && list.length === 0 && <Empty title="Kurslar topilmadi" />}
      <div className="grid gap-3">
        {list.map((c, i) => (
          <div key={c.id} className="card flex flex-wrap items-center gap-4 p-4">
            {academy && <ReorderButtons collection="courses" items={list} index={i} onDone={reload} />}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-electric">{academyName(c.academyId)}</p>
              <p className="font-bold">{c.title}</p>
              <div className="mt-1 flex items-center gap-2"><DifficultyBadge d={c.difficulty} /><span className="font-mono text-xs text-muted">{c.id}</span></div>
            </div>
            <StatusBadge s={c.status} />
            <Link href={`/admin/modules?course=${c.id}`} className="btn-ghost !py-1.5 text-xs"><Layers className="h-3.5 w-3.5" /> Modullar</Link>
            <button className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setEditing(c)} title="Tahrirlash"><Pencil className="h-4 w-4" /></button>
            <StatusActions collection="courses" id={c.id} status={c.status} onDone={reload} />
          </div>
        ))}
      </div>
      {!academy && data && list.length > 1 && <p className="mt-3 text-xs text-muted">Tartibni o&apos;zgartirish uchun yuqoridan akademiyani tanlang.</p>}
      {editing && data && (
        <CourseForm
          initial={editing === "new" ? undefined : editing}
          academies={data.academies}
          defaultAcademy={academy}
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
