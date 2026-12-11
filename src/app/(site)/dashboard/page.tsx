"use client";

import Link from "next/link";
import { Award, BookOpen, CheckCircle2, ClipboardCheck, MailWarning, Sparkles } from "lucide-react";
import { api, myAttempts, myEnrollments, myProgress, useAsync } from "@/lib/data";
import { useAuth } from "@/components/AuthProvider";
import { RequireAuth } from "@/components/RequireAuth";
import { CourseCard } from "@/components/ContentBits";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";

function Stat({ icon: Icon, label, value }: { icon: typeof BookOpen; label: string; value: string | number }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric/10 text-electric"><Icon className="h-6 w-6" /></div>
      <div>
        <p className="text-2xl font-extrabold">{value}</p>
        <p className="text-sm text-muted">{label}</p>
      </div>
    </div>
  );
}

function Dashboard() {
  const { user, profile } = useAuth();
  const uid = user!.uid;
  const { data, error, loading, reload } = useAsync(async () => {
    const [enrollments, progress, attempts, courses, academies, lessons] = await Promise.all([
      myEnrollments(uid),
      myProgress(uid),
      myAttempts(uid),
      api.courses(),
      api.academies(),
      api.allLessons(),
    ]);
    return { enrollments, progress, attempts, courses, academies, lessons };
  }, [uid]);

  if (loading) return <Loading />;
  if (error || !data) return <div className="container-page py-10"><ErrorBox message={error ?? ""} onRetry={reload} /></div>;

  const done = new Set(data.progress.filter((p) => p.completed).map((p) => p.lessonId));
  const enrolledIds = new Set(data.enrollments.map((e) => e.courseId));
  // Darsni boshlagan kurslar ham "mening kurslarim"ga kiradi
  data.progress.forEach((p) => enrolledIds.add(p.courseId));
  const myCourses = data.courses.filter((c) => enrolledIds.has(c.id));
  const pct = (courseId: string) => {
    const ls = data.lessons.filter((l) => l.courseId === courseId);
    return ls.length ? Math.round((ls.filter((l) => done.has(l.id)).length / ls.length) * 100) : 0;
  };
  const color = (academyId: string) => data.academies.find((a) => a.id === academyId)?.color;
  const recommended = data.courses.filter((c) => !enrolledIds.has(c.id) && c.difficulty === "beginner").slice(0, 3);
  const avg = data.attempts.length ? Math.round(data.attempts.reduce((s, a) => s + a.percent, 0) / data.attempts.length) : 0;
  const recentLessons = data.progress
    .filter((p) => p.completed)
    .sort((a, b) => b.completedAt - a.completedAt)
    .slice(0, 5)
    .map((p) => ({ p, l: data.lessons.find((l) => l.id === p.lessonId) }))
    .filter((x) => x.l);

  return (
    <div className="container-page space-y-10 py-10">
      <div>
        <h1 className="text-3xl font-extrabold">Salom, {profile?.displayName ?? user?.displayName ?? "o'quvchi"}! 👋</h1>
        <p className="mt-1 text-muted">Bugun nimani o&apos;rganamiz?</p>
      </div>

      {!user!.emailVerified && (
        <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
          <MailWarning className="h-5 w-5 shrink-0" />
          <span className="flex-1">Emailingiz hali tasdiqlanmagan.</span>
          <Link href="/verify-email" className="font-semibold underline">Tasdiqlash</Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={BookOpen} label="Mening kurslarim" value={myCourses.length} />
        <Stat icon={CheckCircle2} label="Tugatilgan darslar" value={done.size} />
        <Stat icon={ClipboardCheck} label="Topshirilgan testlar" value={data.attempts.length} />
        <Stat icon={Award} label="O'rtacha test natijasi" value={`${avg}%`} />
      </div>

      <section>
        <h2 className="text-xl font-bold">Mening kurslarim</h2>
        {myCourses.length === 0 ? (
          <div className="mt-4">
            <Empty title="Hali kursga yozilmagansiz" text="Akademiyalardan o'zingizga mos kursni tanlang." action={<Link href="/academies" className="btn-primary">Kurslarni ko&apos;rish</Link>} />
          </div>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {myCourses.map((c) => <CourseCard key={c.id} course={c} color={color(c.academyId)} progress={pct(c.id)} />)}
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-bold">So&apos;nggi faollik</h2>
          {recentLessons.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Hali dars tugatilmagan.</p>
          ) : (
            <ul className="mt-3 space-y-2.5 text-sm">
              {recentLessons.map(({ p, l }) => (
                <li key={p.id} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald" />
                  <Link href={`/lessons/${l!.id}`} className="flex-1 hover:text-electric">{l!.title}</Link>
                  <span className="text-xs text-muted">{new Date(p.completedAt).toLocaleDateString("uz-UZ")}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card p-6">
          <h2 className="font-bold">Test natijalari</h2>
          {data.attempts.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Hali test topshirilmagan.</p>
          ) : (
            <ul className="mt-3 space-y-2.5 text-sm">
              {data.attempts.slice(0, 6).map((a) => (
                <li key={a.id} className="flex items-center gap-2">
                  <span className={`badge ${a.passed ? "bg-emerald/15 text-emerald-600 dark:text-emerald" : "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"}`}>{a.percent}%</span>
                  <span className="flex-1">{a.quizTitle}</span>
                  <span className="text-xs text-muted">{new Date(a.createdAt).toLocaleDateString("uz-UZ")}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {recommended.length > 0 && (
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Sparkles className="h-5 w-5 text-emerald" /> Tavsiya etilgan kurslar</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((c) => <CourseCard key={c.id} course={c} color={color(c.academyId)} />)}
          </div>
        </section>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <RequireAuth>
      <Dashboard />
    </RequireAuth>
  );
}
