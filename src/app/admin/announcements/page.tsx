"use client";

import { useState } from "react";
import { Pencil, Pin, Plus } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, Field, Modal, SaveBar, StatusActions, contentAction } from "@/components/admin/kit";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Announcement } from "@/lib/types";

function AnnouncementForm({ initial, onClose, onSaved }: { initial?: Announcement; onClose: () => void; onSaved: () => void }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [pinned, setPinned] = useState(initial?.pinned ?? false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = { title, body, pinned, order: initial?.order ?? 0 };
      await contentAction(initial ? { action: "update", collection: "announcements", id: initial.id, data } : { action: "create", collection: "announcements", data });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title={initial ? "E'lonni tahrirlash" : "Yangi e'lon"} onClose={onClose} wide>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Sarlavha"><input className="input" required value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <MarkdownEditor value={body} onChange={setBody} minRows={10} label="Matn" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-electric" checked={pinned} onChange={(e) => setPinned(e.target.checked)} /> Muhim (yuqorida qadab qo&apos;yish)</label>
        <SaveBar busy={busy} error={error} onCancel={onClose} />
      </form>
    </Modal>
  );
}

export default function AdminAnnouncements() {
  const [editing, setEditing] = useState<Announcement | "new" | null>(null);
  const { data, error, loading, reload } = useAsync(() => listAll<Announcement>("announcements"), []);
  return (
    <>
      <AdminTitle title="E'lonlar" text="Saqlangach, nashr qilish tugmasi (ko'z belgisi) bilan e'lon qiling">
        <button className="btn-primary" onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Yangi e&apos;lon</button>
      </AdminTitle>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.length === 0 && <Empty title="E'lonlar yo'q" />}
      <div className="grid gap-2.5">
        {data?.sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0)).map((a) => (
          <div key={a.id} className="card flex flex-wrap items-center gap-3 p-4">
            {a.pinned && <Pin className="h-4 w-4 text-electric" />}
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{a.title}</p>
              {a.publishedAt && <p className="text-xs text-muted">{new Date(a.publishedAt).toLocaleString("uz-UZ")}</p>}
            </div>
            <StatusBadge s={a.status} />
            <button className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setEditing(a)} title="Tahrirlash"><Pencil className="h-4 w-4" /></button>
            <StatusActions collection="announcements" id={a.id} status={a.status} onDone={reload} />
          </div>
        ))}
      </div>
      {editing && <AnnouncementForm initial={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
    </>
  );
}
