"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Pencil, PlayCircle, Plus, Search } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { useAuth } from "@/components/AuthProvider";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, ReorderButtons, StatusActions, StatusFilter } from "@/components/admin/kit";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Academy, Course, Lesson, Module } from "@/lib/types";

function Lessons() {
  const sp = useSearchParams();
  const { role, user } = useAuth();
  const isAdmin = role === "admin";
  const [academy, setAcademy] = useState("");
  const [course, setCourse] = useState("");
  const [moduleId, setModuleId] = useState(sp.get("module") ?? "");
  const [status, setStatus] = useState(sp.get("status") ?? "");
  const [q, setQ] = useState("");

  const { data, error, loading, reload } = useAsync(async () => {
    if (!isAdmin) {
      // Muallif faqat o'z darslarini ko'radi (Security Rules ham shuni talab qiladi)
      return { lessons: await listAll<Lesson>("lessons", { authorId: user!.uid }), academies: [], courses: [], modules: [] };
    }
    const [lessons, academies, courses, modules] = await Promise.all([
      listAll<Lesson>("lessons"),
      listAll<Academy>("academies"),
      listAll<Course>("courses"),
      listAll<Module>("modules"),
    ]);
    return { lessons, academies, courses, modules };
  }, [isAdmin, user?.uid]);

  const list = (data?.lessons ?? [])
    .filter((l) => (!academy || l.academyId === academy) && (!course || l.courseId === course) && (!moduleId || l.moduleId === moduleId))
    .filter((l) => !status || l.status === status)
    .filter((l) => !q || l.title.toLowerCase().includes(q.toLowerCase()));
  const modTitle = (id: string) => data?.modules.find((m) => m.id === id)?.title ?? "";
  const courseTitle = (id: string) => data?.courses.find((c) => c.id === id)?.title ?? "";

  return (
    <>
      <AdminTitle title={isAdmin ? "Darslar" : "Mening darslarim"} text={isAdmin ? "Barcha darslar. Tartib modul ichida o'zgartiriladi." : "Yozgan darslaringizni admin ko'rib chiqib nashr qiladi."}>
        <Link href={`/admin/lessons/new${moduleId ? `?module=${moduleId}` : ""}`} className="btn-primary"><Plus className="h-4 w-4" /> Yangi dars</Link>
      </AdminTitle>
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
          <input className="input !pl-9" placeholder="Qidirish..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {isAdmin && (
          <>
            <select className="input !w-auto" value={academy} onChange={(e) => { setAcademy(e.target.value); setCourse(""); setModuleId(""); }} aria-label="Akademiya">
              <option value="">Barcha akademiyalar</option>
              {data?.academies.map((a) => <option key={a.id} value={a.id}>{a.shortTitle}</option>)}
            </select>
            <select className="input !w-auto max-w-64" value={course} onChange={(e) => { setCourse(e.target.value); setModuleId(""); }} aria-label="Kurs">
              <option value="">Barcha kurslar</option>
              {data?.courses.filter((c) => !academy || c.academyId === academy).map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
            <select className="input !w-auto max-w-64" value={moduleId} onChange={(e) => setModuleId(e.target.value)} aria-label="Modul">
              <option value="">Barcha modullar</option>
              {data?.modules.filter((m) => (!course || m.courseId === course) && (!academy || m.academyId === academy)).map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
            </select>
          </>
        )}
        <StatusFilter value={status} onChange={setStatus} />
      </div>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && list.length === 0 && <Empty title="Darslar topilmadi" />}
      <div className="grid gap-2.5">
        {list.map((l, i) => (
          <div key={l.id} className="card flex flex-wrap items-center gap-3 p-3.5">
            {isAdmin && moduleId && <ReorderButtons collection="lessons" items={list} index={i} onDone={reload} />}
            <div className="min-w-0 flex-1">
              {isAdmin && <p className="truncate text-xs text-electric">{courseTitle(l.courseId)} · {modTitle(l.moduleId)}</p>}
              <p className="flex items-center gap-1.5 font-semibold">
                {l.video && <PlayCircle className="h-4 w-4 shrink-0 text-red-500" />} {l.title}
              </p>
            </div>
            <StatusBadge s={l.status} />
            <Link href={`/admin/lessons/${l.id}`} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" title="Tahrirlash"><Pencil className="h-4 w-4" /></Link>
            {isAdmin && <StatusActions collection="lessons" id={l.id} status={l.status} onDone={reload} />}
          </div>
        ))}
      </div>
      {isAdmin && !moduleId && list.length > 1 && <p className="mt-3 text-xs text-muted">Darslar tartibini o&apos;zgartirish uchun modulni tanlang.</p>}
    </>
  );
}

export default function AdminLessons() {
  return (
    <Suspense>
      <Lessons />
    </Suspense>
  );
}
