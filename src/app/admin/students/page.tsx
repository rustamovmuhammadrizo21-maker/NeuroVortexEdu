"use client";

import { useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Search } from "lucide-react";
import { db } from "@/lib/firebase/client";
import { useAsync } from "@/lib/data";
import { AdminTitle } from "@/components/admin/kit";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Enrollment, LessonProgress, QuizAttempt, UserProfile } from "@/lib/types";

async function all<T>(col: string): Promise<T[]> {
  const s = await getDocs(collection(db(), col));
  return s.docs.map((d) => ({ ...(d.data() as T), id: d.id }));
}

export default function AdminStudents() {
  const [q, setQ] = useState("");
  // MVP: kichik va o'rta hajm uchun barcha yozuvlar o'qiladi. Ko'payganda server tomonida agregatsiya qilinadi.
  const { data, error, loading, reload } = useAsync(async () => {
    const [users, enrollments, progress, attempts] = await Promise.all([
      all<UserProfile>("users"),
      all<Enrollment>("enrollments"),
      all<LessonProgress>("lessonProgress"),
      all<QuizAttempt>("quizAttempts"),
    ]);
    return { users: users.filter((u) => u.role === "student"), enrollments, progress, attempts };
  }, []);

  const list = (data?.users ?? []).filter((u) => !q || `${u.displayName} ${u.email}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <AdminTitle title="O'quvchilar" text={`Jami: ${data?.users.length ?? "…"} ta o'quvchi`} />
      <div className="relative mb-5 max-w-sm">
        <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
        <input className="input !pl-9" placeholder="Ism yoki email..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && list.length === 0 && <Empty title="O'quvchilar yo'q" />}
      {data && list.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-light text-left text-xs text-muted uppercase dark:bg-navy">
              <tr>
                <th className="px-4 py-3">O&apos;quvchi</th>
                <th className="px-4 py-3">Kurslar</th>
                <th className="px-4 py-3">Tugatilgan darslar</th>
                <th className="px-4 py-3">Testlar (o&apos;rtacha)</th>
                <th className="px-4 py-3">Oxirgi kirish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {list.map((u) => {
                const att = data.attempts.filter((a) => a.userId === u.uid);
                const avg = att.length ? Math.round(att.reduce((s, a) => s + a.percent, 0) / att.length) : null;
                return (
                  <tr key={u.uid}>
                    <td className="px-4 py-3"><p className="font-semibold">{u.displayName}</p><p className="text-xs text-muted">{u.email}</p></td>
                    <td className="px-4 py-3">{data.enrollments.filter((e) => e.userId === u.uid).length}</td>
                    <td className="px-4 py-3">{data.progress.filter((p) => p.userId === u.uid && p.completed).length}</td>
                    <td className="px-4 py-3">{att.length}{avg !== null ? ` (${avg}%)` : ""}</td>
                    <td className="px-4 py-3 text-xs text-muted">{u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString("uz-UZ") : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
