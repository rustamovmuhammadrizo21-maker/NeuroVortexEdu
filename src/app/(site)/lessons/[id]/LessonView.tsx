"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookMarked, CalendarCheck, CheckCircle2, Clock, ExternalLink, Library, PenLine, Target, UserRound } from "lucide-react";
import { api, myProgress, setLessonCompleted, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { useAuth } from "@/components/AuthProvider";
import { Markdown } from "@/components/Markdown";
import { PythonRunner } from "@/components/PythonRunner";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { QuizPlayer } from "@/components/QuizPlayer";
import { Breadcrumbs, DifficultyBadge } from "@/components/ContentBits";
import { ErrorBox, Loading, NotConfigured } from "@/components/ui/States";
import type { Lesson, LinkItem } from "@/lib/types";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { LoginRequired } from "@/components/LoginRequired";

function LinkList({ items }: { items: LinkItem[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((r, i) => (
        <li key={i}>
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 font-medium text-electric hover:underline">
            <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {r.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LessonView({ id, initial }: { id: string; initial: Lesson | null }) {
  const { user, loading } = useAuth();
  if (!initial && !firebaseConfigured) return <NotConfigured />;
  if (user) return <LessonContent id={id} />;
  // Sessiya aniqlanguncha qulf ko'rsatilmaydi: kirgan o'quvchi "ro'yxatdan o'ting"ni ko'rib qolmasin
  if (initial) return <LessonIntro lesson={initial} checking={loading} />;
  return loading ? <Loading /> : <LessonGate id={id} />;
}

/** Server ma'lumot bermagan holat (masalan, dars endi nashr etilgan) */
function LessonGate({ id }: { id: string }) {
  const { data, error, loading, reload } = useAsync(() => api.lessonPreview(id), [id]);
  if (loading) return <Loading />;
  if (error) return <div className="container-page py-10"><ErrorBox message={error} onRetry={reload} /></div>;
  if (!data) notFound();
  return <LessonIntro lesson={data} checking={false} />;
}

/** Mehmon uchun: sarlavha, tavsif va maqsadlar ko'rinadi, dars matni esa yopiq */
function LessonIntro({ lesson: data, checking }: { lesson: Lesson; checking: boolean }) {
  return (
    <article>
      <header className="nv-hero-bg relative overflow-hidden bg-light dark:bg-surface">
        <ParticlesBackground />
        <div className="container-page relative pt-10 pb-16">
          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl">{data.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
            <DifficultyBadge d={data.difficulty} />
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {data.estimatedMinutes} daqiqa</span>
          </div>
        </div>
      </header>
      <div className="container-page max-w-3xl space-y-6 py-10">
        {data.summary && (
          <section className="card p-6">
            <h2 className="font-bold">Bu darsda</h2>
            <p className="mt-2 text-[15.5px] leading-7">{data.summary}</p>
            {data.objectives?.length > 0 && (
              <ul className="mt-4 space-y-2">
                {data.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" /> {o}</li>
                ))}
              </ul>
            )}
          </section>
        )}
        {checking ? <Loading /> : <LoginRequired next={`/lessons/${data.id}`} title="Darsni o'qish uchun ro'yxatdan o'ting" />}
      </div>
    </article>
  );
}

function LessonContent({ id }: { id: string }) {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);

  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const lesson = await api.lesson(id);
    if (!lesson) return { lesson: null };
    const [course, modules, siblings, quizzes] = await Promise.all([
      api.course(lesson.courseId),
      api.modules(lesson.courseId),
      api.lessonsByCourse(lesson.courseId),
      api.quizzesForLesson(id),
    ]);
    return { lesson, course, modules, siblings, quizzes };
  }, [id]);

  const progress = useAsync(async () => {
    if (!user || !firebaseConfigured) return false;
    const p = await myProgress(user.uid);
    return p.some((x) => x.lessonId === id && x.completed);
  }, [user?.uid, id]);

  const nav = useMemo(() => {
    if (!data?.siblings || !data.modules) return { prev: null, next: null, related: [] };
    const mOrder = new Map(data.modules.map((m) => [m.id, m.order]));
    const ordered = data.siblings
      .filter((l) => mOrder.has(l.moduleId))
      .sort((a, b) => (mOrder.get(a.moduleId)! - mOrder.get(b.moduleId)!) || a.order - b.order);
    const i = ordered.findIndex((l) => l.id === id);
    const tags = new Set(data.lesson?.tags ?? []);
    const related = data.siblings.filter((l) => l.id !== id && l.tags?.some((t) => tags.has(t))).slice(0, 4);
    return { prev: i > 0 ? ordered[i - 1] : null, next: i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : null, related };
  }, [data, id]);

  if (loading) return <Loading />;
  if (error) return <div className="container-page py-10"><ErrorBox message={error} onRetry={reload} /></div>;
  if (!data?.lesson) notFound();
  const { lesson, course, modules = [], quizzes = [] } = data;
  const mod = modules.find((m) => m.id === lesson.moduleId);
  const completed = progress.data === true;

  async function toggleComplete() {
    if (!user) return;
    setSaving(true);
    try {
      await setLessonCompleted(user.uid, lesson, !completed);
      progress.reload();
    } finally {
      setSaving(false);
    }
  }

  return (
    <article>
      <header className="nv-hero-bg relative overflow-hidden bg-light dark:bg-surface">
        <ParticlesBackground />
        <div className="container-page relative pt-10 pb-20">
          <Breadcrumbs
            items={[
              ...(course ? [{ href: `/courses/${course.id}`, label: course.title }] : []),
              ...(mod ? [{ href: `/modules/${mod.id}`, label: mod.title }] : []),
              { label: lesson.title },
            ]}
          />
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl">{lesson.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
            <DifficultyBadge d={lesson.difficulty} />
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {lesson.estimatedMinutes} daqiqa</span>
            <span className="flex items-center gap-1"><UserRound className="h-4 w-4" /> {lesson.authorName}</span>
            {lesson.lastReviewedAt && (
              <span className="flex items-center gap-1"><CalendarCheck className="h-4 w-4" /> Tekshirilgan: {lesson.lastReviewedAt}</span>
            )}
          </div>
        </div>
      </header>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          {lesson.video && (
            <YouTubeEmbed
              video={lesson.video}
              quizAnchor={quizzes.length > 0 ? "lesson-quiz" : undefined}
              next={nav.next ? { href: `/lessons/${nav.next.id}`, title: nav.next.title } : null}
            />
          )}

          {lesson.summary && (
            <section className="card p-6">
              <h2 className="font-bold">Bu darsda</h2>
              <p className="mt-2 text-[15.5px] leading-7">{lesson.summary}</p>
            </section>
          )}

          {lesson.objectives?.length > 0 && (
            <section className="card p-6">
              <h2 className="flex items-center gap-2 font-bold"><Target className="h-5 w-5 text-electric" /> O&apos;quv maqsadlari</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" /> {o}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="card p-6 sm:p-8">
            <Markdown runnable>{lesson.content}</Markdown>
          </section>

          {lesson.exercises?.trim() && (
            <section className="card p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-bold"><PenLine className="h-5 w-5 text-electric" /> Amaliy mashqlar</h2>
              <div className="mt-2"><Markdown runnable>{lesson.exercises}</Markdown></div>
              {lesson.content.includes("```python") && (
                <div className="mt-6">
                  <h3 className="font-bold">Yechimingizni shu yerda sinang</h3>
                  <p className="mt-1 text-sm text-muted">Kodni yozing va ishga tushiring. Yozganingiz shu brauzerda saqlanib turadi.</p>
                  <PythonRunner key={id} code="# Kodingizni shu yerga yozing" storageKey={`nv-code-${id}`} label="Mashqlar uchun kod muharriri" minRows={6} />
                </div>
              )}
            </section>
          )}

          {quizzes.length > 0 && (
            <div id="lesson-quiz" className="scroll-mt-28 space-y-8">
              {quizzes.map((q) => (
                <QuizPlayer key={q.id} quiz={q} onFinished={(r) => r.passed && user && !completed && toggleComplete()} />
              ))}
            </div>
          )}

          {(lesson.resources?.length > 0 || lesson.references?.length > 0) && (
            <section className="card grid gap-6 p-6 sm:grid-cols-2">
              {lesson.resources?.length > 0 && (
                <div>
                  <h2 className="mb-3 flex items-center gap-2 font-bold"><Library className="h-5 w-5 text-electric" /> Qo&apos;shimcha resurslar</h2>
                  <LinkList items={lesson.resources} />
                </div>
              )}
              {lesson.references?.length > 0 && (
                <div>
                  <h2 className="mb-3 flex items-center gap-2 font-bold"><BookMarked className="h-5 w-5 text-electric" /> Manbalar</h2>
                  <LinkList items={lesson.references} />
                </div>
              )}
            </section>
          )}

          <nav className="grid gap-3 sm:grid-cols-2" aria-label="Darslar orasida">
            {nav.prev ? (
              <Link href={`/lessons/${nav.prev.id}`} className="card flex items-center gap-3 p-4 hover:shadow-md">
                <ArrowLeft className="h-5 w-5 text-electric" />
                <span><span className="block text-xs text-muted">Oldingi dars</span><span className="font-semibold">{nav.prev.title}</span></span>
              </Link>
            ) : <span />}
            {nav.next && (
              <Link href={`/lessons/${nav.next.id}`} className="card flex items-center justify-end gap-3 p-4 text-right hover:shadow-md">
                <span><span className="block text-xs text-muted">Keyingi dars</span><span className="font-semibold">{nav.next.title}</span></span>
                <ArrowRight className="h-5 w-5 text-electric" />
              </Link>
            )}
          </nav>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            {user ? (
              <button onClick={toggleComplete} disabled={saving || progress.loading} className={completed ? "btn-emerald w-full" : "btn-primary w-full"}>
                <CheckCircle2 className="h-5 w-5" /> {completed ? "Tugatilgan" : "Tugatildi deb belgilash"}
              </button>
            ) : (
              <p className="text-sm text-muted">
                Progressni saqlash uchun <Link href={`/login?next=/lessons/${id}`} className="font-semibold text-electric">tizimga kiring</Link>.
              </p>
            )}
          </div>
          {lesson.tags?.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-bold">Mavzular</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {lesson.tags.map((t) => (
                  <Link key={t} href={`/knowledge?q=${encodeURIComponent(t)}`} className="badge bg-slate-100 text-slate-700 hover:bg-electric/10 hover:text-electric dark:bg-white/10 dark:text-slate-300">
                    #{t}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {nav.related.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-bold">Bog&apos;liq darslar</h3>
              <ul className="mt-2 space-y-1.5 text-sm">
                {nav.related.map((l) => (
                  <li key={l.id}><Link href={`/lessons/${l.id}`} className="text-electric hover:underline">{l.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
