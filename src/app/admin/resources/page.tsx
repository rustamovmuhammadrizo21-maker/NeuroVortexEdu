"use client";

import { useState } from "react";
import { ExternalLink, Pencil, Plus } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, Field, Modal, SaveBar, StatusActions, contentAction } from "@/components/admin/kit";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Academy, Resource } from "@/lib/types";

type Form = Omit<Resource, "id" | "status">;

function ResourceForm({ initial, academies, onClose, onSaved }: { initial?: Resource; academies: Academy[]; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState<Form>(initial ?? { title: "", description: "", url: "", academyId: "", type: "website", order: 0 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = { title: f.title, description: f.description, url: f.url, academyId: f.academyId ?? "", type: f.type, order: Number(f.order) || 0 };
      await contentAction(initial ? { action: "update", collection: "resources", id: initial.id, data } : { action: "create", collection: "resources", data });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title={initial ? "Resursni tahrirlash" : "Yangi resurs"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Nomi"><input className="input" required value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
        <Field label="Havola"><input className="input" required type="url" value={f.url} onChange={(e) => set("url", e.target.value)} placeholder="https://" /></Field>
        <Field label="Tavsif"><textarea className="input min-h-20" value={f.description} onChange={(e) => set("description", e.target.value)} /></Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Akademiya">
            <select className="input" value={f.academyId ?? ""} onChange={(e) => set("academyId", e.target.value)}>
              <option value="">Umumiy</option>
              {academies.map((a) => <option key={a.id} value={a.id}>{a.shortTitle}</option>)}
            </select>
          </Field>
          <Field label="Turi">
            <select className="input" value={f.type} onChange={(e) => set("type", e.target.value as Resource["type"])}>
              <option value="website">Sayt</option>
              <option value="article">Maqola</option>
              <option value="video">Video</option>
              <option value="book">Kitob</option>
              <option value="tool">Vosita</option>
            </select>
          </Field>
          <Field label="Tartib"><input type="number" className="input" value={f.order} onChange={(e) => set("order", Number(e.target.value))} /></Field>
        </div>
        <SaveBar busy={busy} error={error} onCancel={onClose} />
      </form>
    </Modal>
  );
}

export default function AdminResources() {
  const [editing, setEditing] = useState<Resource | "new" | null>(null);
  const { data, error, loading, reload } = useAsync(async () => {
    const [resources, academies] = await Promise.all([listAll<Resource>("resources"), listAll<Academy>("academies")]);
    return { resources, academies };
  }, []);
  return (
    <>
      <AdminTitle title="Resurslar" text="Rasmiy saytlar va foydali manbalar">
        <button className="btn-primary" onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Yangi resurs</button>
      </AdminTitle>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.resources.length === 0 && <Empty title="Resurslar yo'q" />}
      <div className="grid gap-2.5">
        {data?.resources.map((r) => (
          <div key={r.id} className="card flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{r.title}</p>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 truncate text-xs text-electric">{r.url} <ExternalLink className="h-3 w-3" /></a>
            </div>
            <span className="text-xs text-muted">{data.academies.find((a) => a.id === r.academyId)?.shortTitle ?? "Umumiy"}</span>
            <StatusBadge s={r.status} />
            <button className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setEditing(r)} title="Tahrirlash"><Pencil className="h-4 w-4" /></button>
            <StatusActions collection="resources" id={r.id} status={r.status} onDone={reload} />
          </div>
        ))}
      </div>
      {editing && data && <ResourceForm initial={editing === "new" ? undefined : editing} academies={data.academies} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
    </>
  );
}
