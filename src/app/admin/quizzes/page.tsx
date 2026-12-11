"use client";

import Link from "next/link";
import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, StatusActions, StatusFilter } from "@/components/admin/kit";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Course, Lesson, Quiz } from "@/lib/types";

export default function AdminQuizzes() {
  const [status, setStatus] = useState("");
  const { data, error, loading, reload } = useAsync(async () => {
    const [quizzes, courses, lessons] = await Promise.all([
      listAll<Quiz & { order?: number }>("quizzes"),
      listAll<Course>("courses"),
      listAll<Lesson>("lessons"),
    ]);
    return { quizzes, courses, lessons };
  }, []);
  const list = (data?.quizzes ?? []).filter((q) => !status || q.status === status);
  return (
    <>
      <AdminTitle title="Testlar" text="Dars testlari (bilimni tekshirish) va kurs bo'yicha baholashlar">
        <Link href="/admin/quizzes/new" className="btn-primary"><Plus className="h-4 w-4" /> Yangi test</Link>
      </AdminTitle>
      <div className="mb-5"><StatusFilter value={status} onChange={setStatus} /></div>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && list.length === 0 && <Empty title="Testlar yo'q" />}
      <div className="grid gap-2.5">
        {list.map((q) => (
          <div key={q.id} className="card flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-electric">
                {data?.courses.find((c) => c.id === q.courseId)?.title}
                {q.lessonId ? ` · ${data?.lessons.find((l) => l.id === q.lessonId)?.title ?? q.lessonId}` : " · Kurs baholashi"}
              </p>
              <p className="font-semibold">{q.title}</p>
              <p className="text-xs text-muted">{q.questions.length} savol · o&apos;tish {q.passingScore}%</p>
            </div>
            <StatusBadge s={q.status} />
            <Link href={`/admin/quizzes/${q.id}`} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" title="Tahrirlash"><Pencil className="h-4 w-4" /></Link>
            <StatusActions collection="quizzes" id={q.id} status={q.status} onDone={reload} />
          </div>
        ))}
      </div>
    </>
  );
}
