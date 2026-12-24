"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { byStudyOrder } from "@/lib/lessonOrder";
import { firebaseConfigured } from "@/lib/firebase/client";
import { DifficultyBadge, VideoBadge } from "@/components/ContentBits";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";
import type { Difficulty } from "@/lib/types";

function norm(s: string) {
  return s.toLowerCase().replace(/[‘’ʻʼ`']/g, "'");
}

function KnowledgeBase() {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [academy, setAcademy] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "">("");

  // Bilimlar bazasi: Akademiya → Kurs → Modul → Dars. Qidiruv brauzerda bajariladi (MVP uchun yetarli,
  // keyinchalik to'liq matnli qidiruv / RAG indeksiga o'tkaziladi).
  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const [lessons, academies, courses] = await Promise.all([api.allLessons(), api.academies(), api.courses()]);
    return { lessons, academies, courses };
  }, []);

  const results = useMemo(() => {
    if (!data) return [];
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return data.lessons
      .filter((l) => (!academy || l.academyId === academy) && (!difficulty || l.difficulty === difficulty))
      .map((l) => {
        const hay = norm(`${l.title} ${l.summary} ${(l.tags ?? []).join(" ")}`);
        const body = norm(l.content ?? "");
        let score = 0;
        for (const t of terms) {
          if (norm(l.title).includes(t)) score += 5;
          if (hay.includes(t)) score += 2;
          if (body.includes(t)) score += 1;
          if (!hay.includes(t) && !body.includes(t)) return { l, score: -1 };
        }
        return { l, score };
      })
      .filter((r) => r.score >= 0)
      .sort((a, b) => b.score - a.score || byStudyOrder(a.l, b.l))
      .map((r) => r.l);
  }, [data, q, academy, difficulty]);

  if (!firebaseConfigured) return <NotConfigured />;
  const courseTitle = (id: string) => data?.courses.find((c) => c.id === id)?.title ?? "";
  const academyTitle = (id: string) => data?.academies.find((a) => a.id === id)?.shortTitle ?? "";

  return (
    <>
      <PageHeader eyebrow="Bilimlar bazasi" title="Darslarni qidirish" text="Mavzu nomini yozing yoki yo'nalishni tanlang.">
        <div className="mt-6 flex max-w-2xl items-center gap-2 rounded-2xl bg-white p-2 shadow-lg">
          <Search className="ml-2 h-5 w-5 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Masalan: sikl, alifbo, grant"
            className="w-full bg-transparent px-2 py-2 text-navy outline-none"
            aria-label="Qidiruv"
          />
        </div>
      </PageHeader>
      <div className="container-page py-10">
        <div className="mb-6 flex flex-wrap gap-3">
          <select className="input !w-auto" value={academy} onChange={(e) => setAcademy(e.target.value)} aria-label="Akademiya">
            <option value="">Barcha akademiyalar</option>
            {data?.academies.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
          <select className="input !w-auto" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty | "")} aria-label="Daraja">
            <option value="">Barcha darajalar</option>
            <option value="beginner">Boshlang&apos;ich</option>
            <option value="intermediate">O&apos;rta</option>
            <option value="advanced">Yuqori</option>
          </select>
        </div>
        {loading && <Loading />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && (results.length === 0 ? (
          <Empty title="Hech narsa topilmadi" text="Boshqa so'z bilan qidirib ko'ring." />
        ) : (
          <>
            <p className="mb-3 text-sm text-muted">{results.length} ta dars</p>
            <div className="grid gap-3">
              {results.map((l) => (
                <Link key={l.id} href={`/lessons/${l.id}`} className="card p-5 transition hover:shadow-md">
                  <p className="text-xs font-semibold text-electric">
                    {academyTitle(l.academyId)} · {courseTitle(l.courseId)}
                  </p>
                  <h2 className="mt-1 text-lg font-bold">{l.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{l.summary}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <DifficultyBadge d={l.difficulty} />
                    {l.video && <VideoBadge />}
                    {l.tags?.slice(0, 4).map((t) => <span key={t} className="text-xs text-muted">#{t}</span>)}
                    {l.lastReviewedAt && <span className="text-xs text-muted">· tekshirilgan {l.lastReviewedAt}</span>}
                  </div>
                </Link>
              ))}
            </div>
          </>
        ))}
      </div>
    </>
  );
}

export default function KnowledgePage() {
  return (
    <Suspense>
      <KnowledgeBase />
    </Suspense>
  );
}
