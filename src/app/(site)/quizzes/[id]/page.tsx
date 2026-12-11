"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { QuizPlayer } from "@/components/QuizPlayer";
import { Breadcrumbs } from "@/components/ContentBits";
import { ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const quiz = await api.quiz(id);
    const course = quiz ? await api.course(quiz.courseId) : null;
    return { quiz, course };
  }, [id]);

  if (!firebaseConfigured) return <NotConfigured />;
  if (loading) return <Loading />;
  if (error) return <div className="container-page py-10"><ErrorBox message={error} onRetry={reload} /></div>;
  if (!data?.quiz) notFound();

  return (
    <>
      <PageHeader eyebrow="Baholash" title={data.quiz.title}>
        {data.course && (
          <div className="mt-4">
            <Breadcrumbs items={[{ href: `/courses/${data.course.id}`, label: data.course.title }, { label: "Test" }]} />
          </div>
        )}
      </PageHeader>
      <div className="container-page max-w-3xl py-10">
        <QuizPlayer quiz={data.quiz} />
      </div>
    </>
  );
}
