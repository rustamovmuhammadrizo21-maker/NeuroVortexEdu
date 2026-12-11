"use client";

import { ExternalLink } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

const TYPE: Record<string, string> = { website: "Sayt", article: "Maqola", video: "Video", book: "Kitob", tool: "Vosita" };

export default function ResourcesPage() {
  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const [resources, academies] = await Promise.all([api.resources(), api.academies()]);
    return { resources, academies };
  }, []);
  if (!firebaseConfigured) return <NotConfigured />;

  const groups = data
    ? [
        ...data.academies.map((a) => ({ key: a.id, title: a.title, items: data.resources.filter((r) => r.academyId === a.id) })),
        { key: "general", title: "Umumiy", items: data.resources.filter((r) => !r.academyId) },
      ].filter((g) => g.items.length)
    : [];

  return (
    <>
      <PageHeader eyebrow="Resurslar" title="O'quv resurslari" text="Rasmiy saytlar, bepul vositalar va ishonchli manbalar to'plami." />
      <div className="container-page space-y-10 py-10">
        {loading && <Loading />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && groups.length === 0 && <Empty title="Resurslar hali qo'shilmagan" />}
        {groups.map((g) => (
          <section key={g.key}>
            <h2 className="text-xl font-bold">{g.title}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="card group p-5 transition hover:shadow-md">
                  <span className="badge bg-electric/10 text-electric">{TYPE[r.type] ?? r.type}</span>
                  <h3 className="mt-2 flex items-start gap-1.5 font-bold group-hover:text-electric">
                    {r.title} <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0" />
                  </h3>
                  <p className="mt-1 text-sm text-muted">{r.description}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
