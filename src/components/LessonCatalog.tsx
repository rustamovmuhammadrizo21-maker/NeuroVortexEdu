"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, PlayCircle } from "lucide-react";
import { AcademyIcon } from "./AcademyIcon";
import { useAuth } from "./AuthProvider";
import { myProgress } from "@/lib/data";

export type CatalogLesson = { id: string; title: string; minutes: number };
export type CatalogCourse = { id: string; title: string; lessons: CatalogLesson[] };
export type CatalogAcademy = { id: string; title: string; short: string; icon: string; courses: CatalogCourse[] };

/**
 * Bosh sahifadagi darslar katalogi: akademiya tablari va tartiblangan darslar ro'yxati.
 * Kirgan o'quvchida tugatilgan darslar belgilanadi va "Davom ettirish" keyingi tugatilmagan darsga olib boradi.
 */
export function LessonCatalog({ academies }: { academies: CatalogAcademy[] }) {
  const { user } = useAuth();
  const [active, setActive] = useState(academies[0]?.id ?? "");
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!user) {
      setDone(new Set());
      return;
    }
    let alive = true;
    myProgress(user.uid)
      .then((rows) => alive && setDone(new Set(rows.filter((r) => r.completed).map((r) => r.lessonId))))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [user]);

  const academy = academies.find((a) => a.id === active) ?? academies[0];
  const lessons = useMemo(() => academy?.courses.flatMap((c) => c.lessons) ?? [], [academy]);
  const next = lessons.find((l) => !done.has(l.id)) ?? lessons[0];
  const doneHere = lessons.filter((l) => done.has(l.id)).length;
  const started = Boolean(user) && doneHere > 0;
  if (!academy) return null;

  let n = 0;
  return (
    <div>
      <div role="tablist" aria-label="Akademiyalar" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {academies.map((a) => {
          const sel = a.id === academy.id;
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              id={`tab-${a.id}`}
              aria-selected={sel}
              aria-controls={`panel-${a.id}`}
              onClick={() => setActive(a.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition ${
                sel
                  ? "border-emerald bg-emerald text-[var(--on-accent)]"
                  : "border-black/10 bg-white hover:border-emerald hover:text-emerald dark:border-white/12 dark:bg-[#141414]"
              }`}
            >
              <AcademyIcon name={a.icon} className="h-4 w-4" />
              {a.short}
            </button>
          );
        })}
      </div>

      <div id={`panel-${academy.id}`} role="tabpanel" aria-labelledby={`tab-${academy.id}`} className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-8">
          {academy.courses.map((c) => (
            <div key={c.id}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-extrabold">{c.title}</h3>
                <Link href={`/courses/${c.id}`} className="shrink-0 text-sm font-bold text-emerald hover:underline">
                  Kurs sahifasi
                </Link>
              </div>
              <ol className="mt-3 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-white dark:divide-white/8 dark:border-white/10 dark:bg-[#141414]">
                {c.lessons.map((l) => {
                  n += 1;
                  const isDone = done.has(l.id);
                  return (
                    <li key={l.id}>
                      <Link href={`/lessons/${l.id}`} className="group flex items-center gap-4 px-4 py-3.5 transition hover:bg-emerald/5 sm:px-5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                            isDone ? "bg-emerald text-[var(--on-accent)]" : "bg-black/5 text-black/70 dark:bg-white/8 dark:text-white/70"
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="h-4 w-4" aria-label="tugatilgan" /> : n}
                        </span>
                        <span className="min-w-0 flex-1 font-semibold group-hover:text-emerald sm:truncate">{l.title}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {l.minutes} daq
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-3xl bg-black p-6 text-white lg:sticky lg:top-28">
          <p className="text-sm font-semibold text-[#34d399]">{academy.title}</p>
          <p className="mt-2 text-2xl font-extrabold">
            {lessons.length} ta dars · {lessons.reduce((s, l) => s + l.minutes, 0)} daqiqa
          </p>
          {user ? (
            <>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div className="h-full rounded-full bg-[#10b981]" style={{ width: `${(doneHere / Math.max(lessons.length, 1)) * 100}%` }} />
              </div>
              <p className="mt-2 text-sm text-white/70">
                {doneHere} / {lessons.length} ta dars tugatilgan
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm text-white/70">Ro&apos;yxatdan o&apos;tsangiz, tugatgan darslaringiz shu yerda belgilanadi.</p>
          )}
          {next && (
            <Link
              href={`/lessons/${next.id}`}
              className="btn mt-6 w-full !rounded-2xl bg-[#10b981] !py-3.5 text-black hover:bg-[#34d399]"
            >
              <PlayCircle className="h-5 w-5" />
              {started ? "Davom ettirish" : "Birinchi darsdan boshlash"}
            </Link>
          )}
          {next && <p className="mt-3 truncate text-center text-xs text-white/60">{next.title}</p>}
          <Link href={`/academies/${academy.id}`} className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#34d399] hover:underline">
            Akademiya sahifasi <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
