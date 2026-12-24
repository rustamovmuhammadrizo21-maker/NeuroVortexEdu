"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { api, useAsync } from "@/lib/data";
import { firebaseConfigured } from "@/lib/firebase/client";
import { QuizPlayer } from "@/components/QuizPlayer";
import { Breadcrumbs } from "@/components/ContentBits";
import { ErrorBox, Loading, NotConfigured, PageHeader } from "@/components/ui/States";
import { useAuth } from "@/components/AuthProvider";
import { LoginRequired } from "@/components/LoginRequired";

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, loading } = useAuth();
  if (!firebaseConfigured) return <NotConfigured />;
  if (loading) return <Loading />;
  if (!user)
    return (
      <div className="container-page max-w-2xl py-16">
        <LoginRequired as="h1" next={`/quizzes/${id}`} title="Testni ishlash uchun ro'yxatdan o'ting" />
      </div>
    );
  return <QuizContent id={id} />;
}

function QuizContent({ id }: { id: string }) {
  const { data, error, loading, reload } = useAsync(async () => {
    if (!firebaseConfigured) return null;
    const quiz = await api.quiz(id);
    const course = quiz ? await api.course(quiz.courseId) : null;
    return { quiz, course };
  }, [id]);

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
