"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { AcademyIcon } from "./AcademyIcon";
import { Reveal } from "./Motion";
import type { Academy, Lesson } from "@/lib/types";

/** Bosh sahifadagi "Yangi darslar" — eng so'nggi yangilangan nashr etilgan darslar */
export function LatestLessons() {
  const { data, loading } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const [lessons, academies] = await Promise.all([api.allLessons(), api.academies()]);
    const latest = [...lessons].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0)).slice(0, 3);
    return { latest, academies };
  }, []);

  if (!firebaseConfigured) return null;
  const academyOf = (id: string): Academy | undefined => data?.academies.find((a) => a.id === id);

  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {loading &&
        [0, 1, 2].map((k) => <div key={k} className="h-[340px] animate-pulse rounded-3xl bg-neutral-100 dark:bg-white/5" />)}
      {data?.latest.map((l: Lesson, k) => {
        const a = academyOf(l.academyId);
        return (
          <Reveal key={l.id} delay={k * 120}>
            <Link
              href={`/lessons/${l.id}`}
              className="group nv-soft-shadow flex h-full flex-col overflow-hidden rounded-3xl bg-white transition hover:-translate-y-1 dark:bg-surface"
            >
              <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-black">
                {l.video ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.video.thumbnailUrl} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(80%_100%_at_0%_0%,color-mix(in_oklab,var(--accent-bright)_45%,transparent),transparent_70%)]" />
                    <div className="nv-grid absolute inset-0 opacity-60 [--grid-line:rgba(255,255,255,0.08)]" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-[#34d399] backdrop-blur transition duration-500 group-hover:scale-110">
                      <AcademyIcon name={a?.icon ?? "BookOpen"} className="h-8 w-8" />
                    </div>
                  </>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {l.lastReviewedAt && (
                    <span className="inline-flex items-center gap-1 text-muted">
                      <CalendarDays className="h-3.5 w-3.5" /> {l.lastReviewedAt.split("-").reverse().join(".")}
                    </span>
                  )}
                  {a && <span className="rounded-full bg-emerald/10 px-2.5 py-1 font-semibold text-emerald">{a.shortTitle}</span>}
                </div>
                <h3 className="mt-3 text-lg leading-snug font-bold group-hover:text-emerald">{l.title}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{l.summary}</p>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald">
                    Batafsil <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" /> {l.estimatedMinutes} daq
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
