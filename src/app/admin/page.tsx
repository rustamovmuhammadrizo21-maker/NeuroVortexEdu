"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { collection, getCountFromServer, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { BookOpen, FileText, Layers, PlaySquare, Users, Eye, PencilLine } from "lucide-react";
import { db } from "@/lib/firebase/client";
import { useAsync } from "@/lib/data";
import { useAuth } from "@/components/AuthProvider";
import { AdminTitle } from "@/components/admin/kit";
import { ErrorBox, Loading } from "@/components/ui/States";
import type { AuditLog } from "@/lib/types";

async function count(col: string, ...w: [string, "==" | "!=", unknown][]) {
  const q = query(collection(db(), col), ...w.map(([f, op, v]) => where(f, op, v)));
  return (await getCountFromServer(q)).data().count;
}

export default function AdminOverview() {
  const { role } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (role === "contributor") router.replace("/admin/lessons");
  }, [role, router]);

  const { data, error, loading, reload } = useAsync(async () => {
    if (role !== "admin") return null;
    const [students, courses, modules, lessons, videos, publishedLessons, draftLessons, review, logs] = await Promise.all([
      count("users", ["role", "==", "student"]),
      count("courses"),
      count("modules"),
      count("lessons"),
      count("lessons", ["video", "!=", null]),
      count("lessons", ["status", "==", "published"]),
      count("lessons", ["status", "==", "draft"]),
      count("lessons", ["status", "==", "review"]),
      getDocs(query(collection(db(), "adminActivityLogs"), orderBy("at", "desc"), limit(8))),
    ]);
    return {
      stats: { students, courses, modules, lessons, videos, publishedLessons, draftLessons, review },
      logs: logs.docs.map((d) => ({ ...(d.data() as AuditLog), id: d.id })),
    };
  }, [role]);

  if (role !== "admin" || loading) return <Loading />;
  if (error || !data) return <ErrorBox message={error ?? ""} onRetry={reload} />;
  const s = data.stats;
  const cards = [
    { label: "O'quvchilar", value: s.students, icon: Users, href: "/admin/students" },
    { label: "Kurslar", value: s.courses, icon: BookOpen, href: "/admin/courses" },
    { label: "Modullar", value: s.modules, icon: Layers, href: "/admin/modules" },
    { label: "Darslar", value: s.lessons, icon: FileText, href: "/admin/lessons" },
    { label: "Video darslar", value: s.videos, icon: PlaySquare, href: "/admin/videos" },
    { label: "Nashr etilgan darslar", value: s.publishedLessons, icon: Eye, href: "/admin/lessons" },
    { label: "Qoralama darslar", value: s.draftLessons, icon: PencilLine, href: "/admin/lessons" },
  ];

  return (
    <>
      <AdminTitle title="Umumiy ko'rinish" text="Platformadagi kontent va faollik">
        <Link href="/admin/lessons/new" className="btn-primary">Yangi dars</Link>
      </AdminTitle>
      {s.lessons === 0 && (
        <div className="mb-6 rounded-xl bg-electric/10 p-4 text-sm">
          Baza hali bo&apos;sh. <Link href="/admin/settings" className="font-semibold text-electric underline">Sozlamalar</Link> bo&apos;limida
          boshlang&apos;ich ta&apos;limiy kontentni bir tugma bilan yuklashingiz mumkin.
        </div>
      )}
      {s.review > 0 && (
        <div className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
          {s.review} ta dars mualliflardan ko&apos;rib chiqishni kutmoqda.{" "}
          <Link href="/admin/lessons?status=review" className="font-semibold underline">Ko&apos;rish</Link>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card flex items-center gap-4 p-5 transition hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric/10 text-electric"><c.icon className="h-6 w-6" /></div>
            <div>
              <p className="text-2xl font-extrabold">{c.value}</p>
              <p className="text-sm text-muted">{c.label}</p>
            </div>
          </Link>
        ))}
      </div>
      <section className="card mt-8 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">So&apos;nggi faollik</h2>
          <Link href="/admin/audit" className="text-sm font-semibold text-electric">Hammasi</Link>
        </div>
        {data.logs.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Hali faollik yo&apos;q.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 text-sm dark:divide-white/5">
            {data.logs.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
                <span className="font-mono text-xs text-muted">{new Date(l.at).toLocaleString("uz-UZ")}</span>
                <span className="font-semibold">{l.actorEmail}</span>
                <span className="badge bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300">{l.action}</span>
                <span className="text-muted">{l.summary}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
