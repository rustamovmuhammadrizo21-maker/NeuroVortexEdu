"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import { CheckCircle2, Circle, ClipboardCheck, Clock, PlayCircle, Target } from "lucide-react";
import { api, enroll, myEnrollments, myProgress, unenroll, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import type { CourseData } from "@/lib/serverContent";
import type { Quiz } from "@/lib/types";
import { useAuth } from "@/components/AuthProvider";
import { Breadcrumbs, DifficultyBadge } from "@/components/ContentBits";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

export function CourseView({ id, initial }: { id: string; initial: CourseData | null }) {
  const router = useRouter();
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);

  const { data: live, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const course = await api.course(id);
    if (!course) return { course: null };
    const [academy, modules, lessons, quizzes] = await Promise.all([
      api.academy(course.academyId),
      api.modules(id),
      api.lessonsByCourse(id),
      api.quizzesForCourse(id),
    ]);
    return { course, academy, modules, lessons, quizzes };
  }, [id, user?.uid]);

  const data = useMemo(() => (live?.course ? live : initial && { ...initial, quizzes: [] as Quiz[] }), [live, initial]);

  const mine = useAsync(async () => {
    if (!user || !firebaseConfigured) return { enrolled: false, done: new Set<string>() };
    const [en, pr] = await Promise.all([myEnrollments(user.uid), myProgress(user.uid, id)]);
    return { enrolled: en.some((e) => e.courseId === id), done: new Set(pr.filter((p) => p.completed).map((p) => p.lessonId)) };
  }, [user?.uid, id]);

  const grouped = useMemo(() => {
    if (!data?.modules || !data.lessons) return [];
    return data.modules.map((m) => ({ module: m, lessons: data.lessons!.filter((l) => l.moduleId === m.id) })).filter((g) => g.lessons.length);
  }, [data]);

  if (!data && !firebaseConfigured) return <NotConfigured />;
  if (!data && loading) return <Loading />;
  if (!data && error) return <div className="container-page py-10"><ErrorBox message={error} onRetry={reload} /></div>;
  if (!data?.course) notFound();
  const { course, academy, lessons = [], quizzes = [] } = data;
  const firstLesson = grouped[0]?.lessons[0];
  const done = mine.data?.done ?? new Set<string>();
  const progress = lessons.length ? Math.round((lessons.filter((l) => done.has(l.id)).length / lessons.length) * 100) : 0;
  const courseQuizzes = quizzes.filter((q) => !q.lessonId);

  async function toggleEnroll() {
    if (!user) return router.push(`/login?next=/courses/${id}`);
    setBusy(true);
    try {
      if (mine.data?.enrolled) await unenroll(user.uid, id);
      else await enroll(user.uid, id);
      mine.reload();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader eyebrow={academy?.title ?? "Kurs"} title={course.title} text={course.description}>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <DifficultyBadge d={course.difficulty} />
          <span className="text-sm text-muted">{lessons.length} ta dars</span>
        </div>
        <div className="mt-4">
          <Breadcrumbs
            items={[
              { href: "/academies", label: "Akademiyalar" },
              ...(academy ? [{ href: `/academies/${academy.id}`, label: academy.shortTitle || academy.title }] : []),
              { label: course.title },
            ]}
          />
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          {firstLesson && (
            <Link href={`/lessons/${firstLesson.id}`} className="btn-primary !px-6 !py-3">
              <PlayCircle className="h-5 w-5" /> {progress > 0 ? "Davom ettirish" : "Boshlash"}
            </Link>
          )}
          <button onClick={toggleEnroll} disabled={busy} className="btn-ghost !px-6 !py-3">
            {mine.data?.enrolled ? "Kursdan chiqish" : "Kursga yozilish"}
          </button>
        </div>
      </PageHeader>

      <div className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <h2 className="text-2xl font-bold">Kurs dasturi</h2>
          {grouped.length === 0 && <Empty title="Darslar tayyorlanmoqda" />}
          {grouped.map(({ module, lessons: ls }, mi) => (
            <section key={module.id} className="card overflow-hidden">
              <Link href={`/modules/${module.id}`} className="block border-b border-slate-200 bg-light px-5 py-4 hover:bg-slate-100 dark:border-white/10 dark:bg-navy/60 dark:hover:bg-white/5">
                <p className="text-xs font-semibold text-electric uppercase">Modul {mi + 1}</p>
                <h3 className="font-bold">{module.title}</h3>
                {module.description && <p className="mt-0.5 text-sm text-muted">{module.description}</p>}
              </Link>
              <ul>
                {ls.map((l) => (
                  <li key={l.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                    <Link href={`/lessons/${l.id}`} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-white/5">
                      {done.has(l.id) ? <CheckCircle2 className="h-5 w-5 text-emerald" /> : <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600" />}
                      <span className="flex-1 font-medium">{l.title}</span>
                      {l.video && <PlayCircle className="h-4 w-4 text-red-500" aria-label="Video" />}
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <Clock className="h-3.5 w-3.5" /> {l.estimatedMinutes} daq
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {courseQuizzes.length > 0 && (
            <section className="card p-5">
              <h3 className="flex items-center gap-2 font-bold">
                <ClipboardCheck className="h-5 w-5 text-electric" /> Kurs bo&apos;yicha baholash
              </h3>
              <ul className="mt-3 space-y-2">
                {courseQuizzes.map((q) => (
                  <li key={q.id}>
                    <Link href={`/quizzes/${q.id}`} className="font-medium text-electric hover:underline">
                      {q.title} ({q.questions.length} savol)
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside className="space-y-5">
          {user && (
            <div className="card p-5">
              <h3 className="font-bold">Sizning progressingiz</h3>
              <p className="mt-2 text-3xl font-extrabold text-emerald">{progress}%</p>
              <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-white/10">
                <div className="h-2 rounded-full bg-emerald transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
          {course.objectives?.length > 0 && (
            <div className="card p-5">
              <h3 className="flex items-center gap-2 font-bold">
                <Target className="h-5 w-5 text-electric" /> Siz nimani o&apos;rganasiz
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {course.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" /> {o}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
