"use client";

import { notFound } from "next/navigation";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import type { AcademyData } from "@/lib/serverContent";
import { AcademyIcon } from "@/components/AcademyIcon";
import { CourseCard, Breadcrumbs } from "@/components/ContentBits";
import { Empty, ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

export function AcademyView({ id, initial }: { id: string; initial: AcademyData | null }) {
  const { data: live, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const [academy, courses] = await Promise.all([api.academy(id), api.courses(id)]);
    return { academy, courses };
  }, [id]);

  const data = live?.academy ? live : initial;

  if (!data && !firebaseConfigured) return <NotConfigured />;
  if (!data && loading) return <Loading />;
  if (!data && error) return <div className="container-page py-10"><ErrorBox message={error} onRetry={reload} /></div>;
  if (!data?.academy) notFound();
  const { academy, courses } = data;

  return (
    <>
      <PageHeader eyebrow="Akademiya" title={academy.title} text={academy.purpose || academy.description}>
        <div className="mt-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald/25 bg-emerald/10 text-emerald">
            <AcademyIcon name={academy.icon} />
          </div>
          <Breadcrumbs items={[{ href: "/academies", label: "Akademiyalar" }, { label: academy.shortTitle || academy.title }]} />
        </div>
      </PageHeader>
      <div className="container-page py-12">
        <h2 className="text-2xl font-bold">Kurslar</h2>
        {courses.length === 0 ? (
          <div className="mt-6">
            <Empty title="Kurslar tayyorlanmoqda" text="Bu akademiya uchun kurslar tez orada nashr etiladi." />
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
