"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, Pencil, Plus } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, Field, Modal, ReorderButtons, SaveBar, StatusActions, contentAction } from "@/components/admin/kit";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Course, Lesson, Module } from "@/lib/types";

function ModuleForm({ initial, courseId, nextOrder, onClose, onSaved }: { initial?: Module; courseId: string; nextOrder: number; onClose: () => void; onSaved: () => void }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = { courseId: initial?.courseId ?? courseId, title, description, order: initial?.order ?? nextOrder };
      await contentAction(initial ? { action: "update", collection: "modules", id: initial.id, data } : { action: "create", collection: "modules", data });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title={initial ? "Modulni tahrirlash" : "Yangi modul"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Modul nomi"><input className="input" required value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="Tavsif"><textarea className="input min-h-24" value={description} onChange={(e) => setDescription(e.target.value)} /></Field>
        <SaveBar busy={busy} error={error} onCancel={onClose} />
      </form>
    </Modal>
  );
}

function Modules() {
  const sp = useSearchParams();
  const router = useRouter();
  const courseId = sp.get("course") ?? "";
  const [editing, setEditing] = useState<Module | "new" | null>(null);
  const courses = useAsync(() => listAll<Course>("courses"), []);
  const { data, error, loading, reload } = useAsync(async () => {
    if (!courseId) return null;
    const [modules, lessons] = await Promise.all([listAll<Module>("modules", { courseId }), listAll<Lesson>("lessons", { courseId })]);
    return { modules, lessons };
  }, [courseId]);

  return (
    <>
      <AdminTitle title="Modullar" text="Kurs ichidagi bo'limlar. Tartibni strelkalar bilan o'zgartiring.">
        <button className="btn-primary" disabled={!courseId} onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Yangi modul</button>
      </AdminTitle>
      <select className="input mb-5 !w-auto max-w-full" value={courseId} onChange={(e) => router.replace(`/admin/modules?course=${e.target.value}`)} aria-label="Kurs">
        <option value="">— Kursni tanlang —</option>
        {courses.data?.map((c) => <option key={c.id} value={c.id}>{c.title} ({c.academyId})</option>)}
      </select>
      {!courseId && <Empty title="Kursni tanlang" text="Modullarni ko'rish uchun yuqoridan kurs tanlang." />}
      {loading && courseId && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.modules.length === 0 && <Empty title="Bu kursda modul yo'q" />}
      <div className="grid gap-3">
        {data?.modules.map((m, i) => {
          const n = data.lessons.filter((l) => l.moduleId === m.id).length;
          return (
            <div key={m.id} className="card flex flex-wrap items-center gap-4 p-4">
              <ReorderButtons collection="modules" items={data.modules} index={i} onDone={reload} />
              <div className="min-w-0 flex-1">
                <p className="font-bold">{i + 1}. {m.title}</p>
                <p className="truncate text-sm text-muted">{m.description}</p>
              </div>
              <StatusBadge s={m.status} />
              <Link href={`/admin/lessons?module=${m.id}`} className="btn-ghost !py-1.5 text-xs"><FileText className="h-3.5 w-3.5" /> {n} dars</Link>
              <Link href={`/admin/lessons/new?module=${m.id}`} className="btn-ghost !py-1.5 text-xs"><Plus className="h-3.5 w-3.5" /> Dars</Link>
              <button className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setEditing(m)} title="Tahrirlash"><Pencil className="h-4 w-4" /></button>
              <StatusActions collection="modules" id={m.id} status={m.status} onDone={reload} />
            </div>
          );
        })}
      </div>
      {editing && (
        <ModuleForm
          initial={editing === "new" ? undefined : editing}
          courseId={courseId}
          nextOrder={(data?.modules.length ?? 0) + 1}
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

export default function AdminModules() {
  return (
    <Suspense>
      <Modules />
    </Suspense>
  );
}
