"use client";

import { Pin } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { Markdown } from "@/components/Markdown";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

export default function AnnouncementsPage() {
  const { data, error, loading, reload } = useAsync(async () => (firebaseConfigured ? api.announcements() : null), []);
  if (!firebaseConfigured) return <NotConfigured />;
  return (
    <>
      <PageHeader eyebrow="E'lonlar" title="Yangiliklar va e'lonlar" />
      <div className="container-page max-w-3xl space-y-5 py-10">
        {loading && <Loading />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && data.length === 0 && <Empty title="Hozircha e'lonlar yo'q" text="Yangi darslar va muhim xabarlar shu yerda chiqadi." />}
        {data?.map((a) => (
          <article key={a.id} className="card p-6">
            <div className="flex items-center gap-2 text-xs text-muted">
              {a.pinned && <span className="badge bg-electric/10 text-electric"><Pin className="mr-1 h-3 w-3" /> Muhim</span>}
              {a.publishedAt && <time>{new Date(a.publishedAt).toLocaleDateString("uz-UZ")}</time>}
            </div>
            <h2 className="mt-2 text-xl font-bold">{a.title}</h2>
            <div className="mt-2"><Markdown>{a.body}</Markdown></div>
          </article>
        ))}
      </div>
    </>
  );
}
