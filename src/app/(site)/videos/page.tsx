"use client";

import Link from "next/link";
import { useState } from "react";
import { PlayCircle } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { byStudyOrder } from "@/lib/lessonOrder";
import { firebaseConfigured } from "@/lib/firebase/client";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

export default function VideosPage() {
  const [academy, setAcademy] = useState("");
  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const [lessons, academies] = await Promise.all([api.allLessons(), api.academies()]);
    const withVideo = lessons.filter((l) => l.video).sort(byStudyOrder);
    return { lessons: withVideo, academies: academies.filter((a) => withVideo.some((l) => l.academyId === a.id)) };
  }, []);

  if (!firebaseConfigured) return <NotConfigured />;
  const list = (data?.lessons ?? []).filter((l) => !academy || l.academyId === academy);

  return (
    <>
      <PageHeader title="Video darslar" text="Videoni shu yerda ko'rasiz, ostida dars matni va test bor." />
      <div className="container-page py-10">
        {loading && <Loading />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              <button aria-pressed={academy === ""} onClick={() => setAcademy("")} className={academy === "" ? "btn-primary !py-1.5" : "btn-ghost !py-1.5"}>Hammasi</button>
              {data.academies.map((a) => (
                <button key={a.id} aria-pressed={academy === a.id} onClick={() => setAcademy(a.id)} className={academy === a.id ? "btn-primary !py-1.5" : "btn-ghost !py-1.5"}>
                  {a.shortTitle}
                </button>
              ))}
            </div>
            {list.length === 0 ? (
              <Empty title="Hozircha video darslar yo'q" text="Yangi videolar tayyor bo'lgach, shu yerda chiqadi." />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((l) => (
                  <Link key={l.id} href={`/lessons/${l.id}`} className="card group overflow-hidden transition hover:shadow-lg">
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.video!.thumbnailUrl} alt="" className="aspect-video w-full object-cover" loading="lazy" />
                      <PlayCircle className="absolute inset-0 m-auto h-14 w-14 text-white opacity-90 drop-shadow-lg transition group-hover:scale-110" />
                    </div>
                    <div className="p-4">
                      <h2 className="font-bold group-hover:text-electric">{l.title}</h2>
                      <p className="mt-1 line-clamp-2 text-sm text-muted">{l.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
