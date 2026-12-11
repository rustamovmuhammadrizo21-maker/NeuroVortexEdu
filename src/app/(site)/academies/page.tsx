"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { ACADEMIES } from "@/content/academies";
import { AcademyIcon } from "@/components/AcademyIcon";
import { ErrorBox, PageHeader } from "@/components/ui/States";
import type { Academy, Course } from "@/lib/types";

export default function AcademiesPage() {
  const { data, error, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const [academies, courses] = await Promise.all([api.academies(), api.courses()]);
    return { academies, courses };
  }, []);

  // Firebase'dan kelgan ma'lumot bo'lmasa, statik ma'lumot ko'rsatiladi
  const academies: Pick<Academy, "id" | "title" | "description" | "icon" | "color">[] =
    data?.academies?.length ? data.academies : [...ACADEMIES];
  const countFor = (id: string) => data?.courses.filter((c: Course) => c.academyId === id).length;

  return (
    <>
      <PageHeader
        eyebrow="Akademiyalar"
        title="To'rtta akademiya — bitta maqsad"
        text="O'zingizga kerakli yo'nalishni tanlang. Barcha kurslar bepul."
      />
      <div className="container-page py-12">
        {error && <ErrorBox message={error} onRetry={reload} />}
        <div className="mt-2 grid gap-6 md:grid-cols-2">
          {academies.map((a) => {
            const n = countFor(a.id);
            return (
              <Link key={a.id} href={`/academies/${a.id}`} className="card group overflow-hidden transition hover:border-emerald/60">
                <div className="h-1 bg-gradient-to-r from-emerald via-emerald/40 to-transparent" />
                <div className="p-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald/25 bg-emerald/10 text-emerald">
                      <AcademyIcon name={a.icon} className="h-7 w-7" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{a.title}</h2>
                      {n !== undefined && <p className="text-sm text-muted">{n} ta kurs</p>}
                    </div>
                  </div>
                  <p className="mt-4 text-muted">{a.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 font-semibold text-electric">
                    Kirish <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
