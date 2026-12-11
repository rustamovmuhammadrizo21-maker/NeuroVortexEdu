"use client";

import Link from "next/link";
import { Suspense, use, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUp, Plus, Trash2 } from "lucide-react";
import { getById, listAll, useAsync } from "@/lib/data";
import { StatusBadge } from "@/components/ContentBits";
import { Field, contentAction } from "@/components/admin/kit";
import { ErrorBox, Loading } from "@/components/ui/States";
import type { ContentStatus, Course, FullQuestion, Lesson, Quiz, QuizKey, QuestionType } from "@/lib/types";

const newQ = (type: QuestionType = "multiple_choice"): FullQuestion => ({
  id: `q${Math.random().toString(36).slice(2, 8)}`,
  type,
  prompt: "",
  options: type === "multiple_choice" ? ["", "", "", ""] : type === "true_false" ? ["To'g'ri", "Noto'g'ri"] : [],
  correctIndex: type === "short_answer" ? undefined : 0,
  acceptedAnswers: type === "short_answer" ? [""] : undefined,
  explanation: "",
});

function QuizEditor({ id }: { id: string }) {
  const isNew = id === "new";
  const sp = useSearchParams();
  const router = useRouter();
  const meta = useAsync(async () => {
    const [courses, lessons] = await Promise.all([listAll<Course>("courses"), listAll<Lesson>("lessons")]);
    let quiz: Quiz | null = null;
    let key: QuizKey | null = null;
    if (!isNew) [quiz, key] = await Promise.all([getById<Quiz>("quizzes", id), getById<QuizKey>("quizKeys", id)]);
    return { courses, lessons, quiz, key };
  }, [id]);

  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [passingScore, setPassingScore] = useState(70);
  const [questions, setQuestions] = useState<FullQuestion[] | null>(null);
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (questions || !meta.data) return;
    const { quiz, key, lessons } = meta.data;
    if (quiz) {
      setTitle(quiz.title);
      setCourseId(quiz.courseId);
      setLessonId(quiz.lessonId ?? "");
      setPassingScore(quiz.passingScore);
      setStatus(quiz.status);
      setQuestions(quiz.questions.map((q) => ({ ...q, ...(key?.answers?.[q.id] ?? { explanation: "" }) })));
    } else {
      const l = lessons.find((x) => x.id === sp.get("lesson"));
      if (l) {
        setLessonId(l.id);
        setCourseId(l.courseId);
        setTitle(`${l.title} — bilimni tekshirish`);
      }
      setQuestions([newQ()]);
    }
  }, [meta.data, questions, sp]);

  if (meta.error) return <ErrorBox message={meta.error} />;
  if (!meta.data || !questions) return <Loading />;
  if (!isNew && !meta.data.quiz) return <ErrorBox message="Test topilmadi" />;

  const upd = (i: number, patch: Partial<FullQuestion>) => setQuestions((qs) => qs!.map((q, j) => (j === i ? { ...q, ...patch } : q)));
  const move = (i: number, d: -1 | 1) =>
    setQuestions((qs) => {
      const a = [...qs!];
      const j = i + d;
      if (j < 0 || j >= a.length) return a;
      [a[i], a[j]] = [a[j], a[i]];
      return a;
    });

  async function save(publish?: boolean) {
    setBusy(true);
    setMsg(null);
    try {
      const data = {
        title,
        courseId,
        ...(lessonId ? { lessonId } : {}),
        passingScore,
        questions: questions!.map((q) => ({
          id: q.id,
          type: q.type,
          prompt: q.prompt,
          options: q.type === "multiple_choice" ? q.options.filter((o) => o.trim()) : [],
          ...(q.type === "short_answer" ? { acceptedAnswers: (q.acceptedAnswers ?? []).filter((a) => a.trim()) } : { correctIndex: q.correctIndex ?? 0 }),
          explanation: q.explanation,
        })),
      };
      const res = await contentAction(isNew ? { action: "create", collection: "quizzes", data } : { action: "update", collection: "quizzes", id, data });
      const qid = res.id ?? id;
      if (publish) {
        await contentAction({ action: "setStatus", collection: "quizzes", id: qid, status: "published" });
        setStatus("published");
      }
      setMsg({ ok: true, text: publish ? "Saqlandi va nashr etildi ✓" : "Saqlandi ✓" });
      if (isNew) router.replace(`/admin/quizzes/${qid}`);
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  }

  const lessonsOfCourse = meta.data.lessons.filter((l) => l.courseId === courseId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/quizzes" className="btn-ghost !px-2.5" aria-label="Orqaga"><ArrowLeft className="h-4 w-4" /></Link>
          <h1 className="text-2xl font-extrabold">{isNew ? "Yangi test" : "Testni tahrirlash"}</h1>
          {!isNew && <StatusBadge s={status} />}
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost" disabled={busy} onClick={() => save()}>Saqlash</button>
          {status !== "published" && <button className="btn-emerald" disabled={busy} onClick={() => save(true)}>Nashr qilish</button>}
        </div>
      </div>
      {msg && <p className={`rounded-xl px-4 py-2.5 text-sm ${msg.ok ? "bg-emerald/10 text-emerald-600 dark:text-emerald" : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"}`}>{msg.text}</p>}

      <section className="card grid gap-4 p-6 md:grid-cols-2">
        <Field label="Test nomi"><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="O'tish bali (%)"><input type="number" min={0} max={100} className="input" value={passingScore} onChange={(e) => setPassingScore(Number(e.target.value))} /></Field>
        <Field label="Kurs">
          <select className="input" value={courseId} onChange={(e) => { setCourseId(e.target.value); setLessonId(""); }}>
            <option value="">— tanlang —</option>
            {meta.data.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </Field>
        <Field label="Dars" hint="Bo'sh qoldirilsa — butun kurs bo'yicha baholash">
          <select className="input" value={lessonId} onChange={(e) => setLessonId(e.target.value)}>
            <option value="">— Kurs baholashi —</option>
            {lessonsOfCourse.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
          </select>
        </Field>
      </section>

      {questions.map((q, i) => (
        <section key={q.id} className="card space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-lg font-extrabold text-electric">#{i + 1}</span>
            <select className="input !w-auto" value={q.type} onChange={(e) => upd(i, { ...newQ(e.target.value as QuestionType), id: q.id, prompt: q.prompt, explanation: q.explanation })}>
              <option value="multiple_choice">Bir nechta variant</option>
              <option value="true_false">To&apos;g&apos;ri / Noto&apos;g&apos;ri</option>
              <option value="short_answer">Qisqa javob</option>
            </select>
            <div className="ml-auto flex gap-1">
              <button className="btn-ghost !px-2" onClick={() => move(i, -1)} aria-label="Yuqoriga"><ArrowUp className="h-4 w-4" /></button>
              <button className="btn-ghost !px-2" onClick={() => move(i, 1)} aria-label="Pastga"><ArrowDown className="h-4 w-4" /></button>
              <button className="btn-ghost !px-2 text-red-600" onClick={() => setQuestions((qs) => qs!.filter((_, j) => j !== i))} aria-label="O'chirish"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
          <Field label="Savol"><textarea className="input min-h-16" value={q.prompt} onChange={(e) => upd(i, { prompt: e.target.value })} /></Field>
          {q.type === "multiple_choice" && (
            <div className="space-y-2">
              <span className="label">Variantlar (to&apos;g&apos;risini belgilang)</span>
              {q.options.map((o, oi) => (
                <div key={oi} className="flex items-center gap-2">
                  <input type="radio" name={`c-${q.id}`} className="h-4 w-4 accent-emerald" checked={q.correctIndex === oi} onChange={() => upd(i, { correctIndex: oi })} aria-label="To'g'ri javob" />
                  <input className="input" value={o} placeholder={`Variant ${oi + 1}`} onChange={(e) => upd(i, { options: q.options.map((x, k) => (k === oi ? e.target.value : x)) })} />
                  <button className="btn-ghost !px-2" onClick={() => upd(i, { options: q.options.filter((_, k) => k !== oi), correctIndex: (q.correctIndex ?? 0) >= oi && (q.correctIndex ?? 0) > 0 ? (q.correctIndex ?? 0) - 1 : q.correctIndex })} aria-label="Variantni o'chirish"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
              {q.options.length < 8 && <button className="btn-ghost !py-1.5 text-xs" onClick={() => upd(i, { options: [...q.options, ""] })}><Plus className="h-3.5 w-3.5" /> Variant</button>}
            </div>
          )}
          {q.type === "true_false" && (
            <div className="flex gap-4">
              {["To'g'ri", "Noto'g'ri"].map((o, oi) => (
                <label key={oi} className="flex items-center gap-2 text-sm">
                  <input type="radio" name={`c-${q.id}`} className="accent-emerald" checked={q.correctIndex === oi} onChange={() => upd(i, { correctIndex: oi })} /> {o}
                </label>
              ))}
            </div>
          )}
          {q.type === "short_answer" && (
            <Field label="Qabul qilinadigan javoblar (har biri alohida qatorda)" hint="Katta-kichik harf va ortiqcha bo'shliqlar hisobga olinmaydi">
              <textarea className="input min-h-16" value={(q.acceptedAnswers ?? []).join("\n")} onChange={(e) => upd(i, { acceptedAnswers: e.target.value.split("\n") })} />
            </Field>
          )}
          <Field label="Tushuntirish (javobdan keyin ko'rsatiladi)"><textarea className="input min-h-16" value={q.explanation} onChange={(e) => upd(i, { explanation: e.target.value })} /></Field>
        </section>
      ))}
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" onClick={() => setQuestions((qs) => [...qs!, newQ("multiple_choice")])}><Plus className="h-4 w-4" /> Variantli savol</button>
        <button className="btn-ghost" onClick={() => setQuestions((qs) => [...qs!, newQ("true_false")])}><Plus className="h-4 w-4" /> To&apos;g&apos;ri/Noto&apos;g&apos;ri</button>
        <button className="btn-ghost" onClick={() => setQuestions((qs) => [...qs!, newQ("short_answer")])}><Plus className="h-4 w-4" /> Qisqa javob</button>
      </div>
    </div>
  );
}

function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <QuizEditor key={id} id={id} />;
}

export default function QuizEditorPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Page {...props} />
    </Suspense>
  );
}
