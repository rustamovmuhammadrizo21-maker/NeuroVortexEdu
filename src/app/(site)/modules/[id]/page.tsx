"use client";

import Link from "next/link";
import { use } from "react";
import { notFound } from "next/navigation";
import { Clock, PlayCircle } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { Breadcrumbs, DifficultyBadge } from "@/components/ContentBits";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

export default function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const mod = await api.module(id);
    if (!mod) return { mod: null };
    const [course, lessons] = await Promise.all([api.course(mod.courseId), api.lessonsByModule(id)]);
    return { mod, course, lessons };
  }, [id]);

  if (!firebaseConfigured) return <NotConfigured />;
  if (loading) return <Loading />;
  if (error) return <div className="container-page py-10"><ErrorBox message={error} onRetry={reload} /></div>;
  if (!data?.mod) notFound();
  const { mod, course, lessons = [] } = data;

  return (
    <>
      <PageHeader eyebrow="Modul" title={mod.title} text={mod.description}>
        <div className="mt-5">
          <Breadcrumbs
            items={[
              { href: "/academies", label: "Akademiyalar" },
              ...(course ? [{ href: `/courses/${course.id}`, label: course.title }] : []),
              { label: mod.title },
            ]}
          />
        </div>
      </PageHeader>
      <div className="container-page py-12">
        {lessons.length === 0 ? (
          <Empty title="Darslar tayyorlanmoqda" />
        ) : (
          <div className="grid gap-4">
            {lessons.map((l, i) => (
              <Link key={l.id} href={`/lessons/${l.id}`} className="card flex flex-col gap-3 p-5 transition hover:shadow-md sm:flex-row sm:items-center">
                {l.video ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.video.thumbnailUrl} alt="" className="aspect-video w-full rounded-xl object-cover sm:w-48" />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric/10 font-display text-lg font-extrabold text-electric">
                    {i + 1}
                  </div>
                )}
                <div className="flex-1">
                  <h2 className="text-lg font-bold">{l.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{l.summary}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <DifficultyBadge d={l.difficulty} />
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {l.estimatedMinutes} daqiqa</span>
                    {l.video && <span className="flex items-center gap-1 text-red-500"><PlayCircle className="h-3.5 w-3.5" /> Video</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
