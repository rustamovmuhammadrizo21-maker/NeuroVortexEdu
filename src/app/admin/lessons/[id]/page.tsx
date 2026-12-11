"use client";

import Link from "next/link";
import { Suspense, use, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ClipboardList, ExternalLink, Save, Send, Upload } from "lucide-react";
import { getById, listAll, listPublished, useAsync } from "@/lib/data";
import { useAuth } from "@/components/AuthProvider";
import { StatusBadge } from "@/components/ContentBits";
import { Field, LinksEditor, StringListEditor, contentAction } from "@/components/admin/kit";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";
import { VideoField } from "@/components/admin/VideoField";
import { ErrorBox, Loading } from "@/components/ui/States";
import type { Academy, ContentStatus, Course, Difficulty, Lesson, LinkItem, Module, Quiz, VideoInfo } from "@/lib/types";

interface Form {
  moduleId: string;
  title: string;
  summary: string;
  objectives: string[];
  content: string;
  exercises: string;
  video: VideoInfo | null;
  resources: LinkItem[];
  references: LinkItem[];
  tags: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  order: number;
  authorName: string;
  lastReviewedAt: string;
}

const TEMPLATE = `## Ta'rif

...

## Batafsil tushuntirish

...

## Asosiy tushunchalar

- **Tushuncha 1** — izoh
- **Tushuncha 2** — izoh

## Amaliy misollar

...

## Keng tarqalgan xatolar

1. ...

## Xulosa

...
`;

function Editor({ id }: { id: string }) {
  const isNew = id === "new";
  const router = useRouter();
  const sp = useSearchParams();
  const { role, profile } = useAuth();
  const isAdmin = role === "admin";

  const tree = useAsync(async () => {
    const fetcher = isAdmin ? listAll : listPublished;
    const [academies, courses, modules] = await Promise.all([fetcher<Academy>("academies"), fetcher<Course>("courses"), fetcher<Module>("modules")]);
    return { academies, courses, modules };
  }, [isAdmin]);

  const existing = useAsync(async () => {
    if (isNew) return null;
    const [lesson, quizzes] = await Promise.all([getById<Lesson>("lessons", id), isAdmin ? listAll<Quiz & { order?: number }>("quizzes", { lessonId: id }) : Promise.resolve([])]);
    return { lesson, quizzes };
  }, [id, isAdmin]);

  const [f, setF] = useState<Form | null>(null);
  const [academy, setAcademy] = useState("");
  const [course, setCourse] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [status, setStatus] = useState<ContentStatus>("draft");

  useEffect(() => {
    if (f || !tree.data) return;
    if (isNew) {
      const moduleId = sp.get("module") ?? "";
      const m = tree.data.modules.find((x) => x.id === moduleId);
      if (m) {
        setAcademy(m.academyId);
        setCourse(m.courseId);
      }
      setF({
        moduleId,
        title: "",
        summary: "",
        objectives: [""],
        content: TEMPLATE,
        exercises: "",
        video: null,
        resources: [],
        references: [],
        tags: "",
        difficulty: "beginner",
        estimatedMinutes: 15,
        order: 100,
        authorName: profile?.displayName ?? "NeuroVortex jamoasi",
        lastReviewedAt: new Date().toISOString().slice(0, 10),
      });
    } else if (existing.data?.lesson) {
      const l = existing.data.lesson;
      setAcademy(l.academyId);
      setCourse(l.courseId);
      setStatus(l.status);
      setF({
        moduleId: l.moduleId,
        title: l.title,
        summary: l.summary ?? "",
        objectives: l.objectives ?? [],
        content: l.content ?? "",
        exercises: l.exercises ?? "",
        video: l.video ?? null,
        resources: l.resources ?? [],
        references: l.references ?? [],
        tags: (l.tags ?? []).join(", "),
        difficulty: l.difficulty,
        estimatedMinutes: l.estimatedMinutes ?? 15,
        order: l.order ?? 0,
        authorName: l.authorName ?? "",
        lastReviewedAt: l.lastReviewedAt ?? "",
      });
    }
  }, [tree.data, existing.data, isNew, sp, f, profile]);

  const courses = useMemo(() => tree.data?.courses.filter((c) => !academy || c.academyId === academy) ?? [], [tree.data, academy]);
  const modules = useMemo(() => tree.data?.modules.filter((m) => m.courseId === course) ?? [], [tree.data, course]);

  if (tree.loading || existing.loading || !f) {
    if (tree.error || existing.error) return <ErrorBox message={tree.error ?? existing.error ?? ""} />;
    if (!isNew && existing.data && !existing.data.lesson) return <ErrorBox message="Dars topilmadi yoki ruxsat yo'q" />;
    return <Loading />;
  }
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => (x ? { ...x, [k]: v } : x));

  async function save(nextStatus?: ContentStatus) {
    if (!f) return;
    setBusy(true);
    setMsg(null);
    try {
      const data = {
        moduleId: f.moduleId,
        title: f.title,
        summary: f.summary,
        objectives: f.objectives.map((o) => o.trim()).filter(Boolean),
        content: f.content,
        exercises: f.exercises,
        video: f.video,
        resources: f.resources.filter((r) => r.title.trim() && r.url.trim()),
        references: f.references.filter((r) => r.title.trim() && r.url.trim()),
        tags: f.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean),
        difficulty: f.difficulty,
        estimatedMinutes: Number(f.estimatedMinutes) || 15,
        order: Number(f.order) || 0,
        authorName: f.authorName,
        ...(f.lastReviewedAt ? { lastReviewedAt: f.lastReviewedAt } : {}),
      };
      if (!data.moduleId) throw new Error("Modulni tanlang");
      // Nashr qilishdan oldin avval saqlanadi, keyin holat alohida o'zgartiriladi (server bo'sh darsni nashr qilmaydi)
      const saveStatus = nextStatus === "published" ? undefined : nextStatus;
      const res = await contentAction(
        isNew
          ? { action: "create", collection: "lessons", status: saveStatus ?? "draft", data }
          : { action: "update", collection: "lessons", id, ...(saveStatus ? { status: saveStatus } : {}), data },
      );
      const lessonId: string = res.id ?? id;
      if (nextStatus === "published") await contentAction({ action: "setStatus", collection: "lessons", id: lessonId, status: "published" });
      if (nextStatus) setStatus(nextStatus);
      setMsg({ ok: true, text: nextStatus === "published" ? "Saqlandi va nashr etildi ✓" : nextStatus === "review" ? "Ko'rib chiqishga yuborildi ✓" : "Qoralama saqlandi ✓" });
      if (isNew) router.replace(`/admin/lessons/${lessonId}`);
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/lessons" className="btn-ghost !px-2.5" aria-label="Orqaga"><ArrowLeft className="h-4 w-4" /></Link>
          <div>
            <h1 className="text-2xl font-extrabold">{isNew ? "Yangi dars" : "Darsni tahrirlash"}</h1>
            {!isNew && <div className="mt-1 flex items-center gap-2"><StatusBadge s={status} /><span className="font-mono text-xs text-muted">{id}</span></div>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isNew && status === "published" && (
            <Link href={`/lessons/${id}`} target="_blank" className="btn-ghost"><ExternalLink className="h-4 w-4" /> Saytda ko&apos;rish</Link>
          )}
          <button className="btn-ghost" disabled={busy} onClick={() => save(status === "published" ? undefined : "draft")}>
            <Save className="h-4 w-4" /> {status === "published" ? "Saqlash" : "Qoralama saqlash"}
          </button>
          {isAdmin ? (
            status !== "published" && <button className="btn-emerald" disabled={busy} onClick={() => save("published")}><Upload className="h-4 w-4" /> Nashr qilish</button>
          ) : (
            <button className="btn-primary" disabled={busy} onClick={() => save("review")}><Send className="h-4 w-4" /> Ko&apos;rib chiqishga yuborish</button>
          )}
        </div>
      </div>
      {msg && <p className={`rounded-xl px-4 py-2.5 text-sm ${msg.ok ? "bg-emerald/10 text-emerald-600 dark:text-emerald" : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"}`}>{msg.text}</p>}

      <section className="card space-y-4 p-6">
        <h2 className="font-bold">1. Joylashuv</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Akademiya">
            <select className="input" value={academy} onChange={(e) => { setAcademy(e.target.value); setCourse(""); set("moduleId", ""); }}>
              <option value="">— tanlang —</option>
              {tree.data?.academies.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
          </Field>
          <Field label="Kurs">
            <select className="input" value={course} onChange={(e) => { setCourse(e.target.value); set("moduleId", ""); }}>
              <option value="">— tanlang —</option>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </Field>
          <Field label="Modul">
            <select className="input" value={f.moduleId} onChange={(e) => set("moduleId", e.target.value)} required>
              <option value="">— tanlang —</option>
              {modules.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
            </select>
          </Field>
        </div>
      </section>

      <section className="card space-y-4 p-6">
        <h2 className="font-bold">2. Asosiy ma&apos;lumot</h2>
        <Field label="Dars nomi"><input className="input text-lg font-semibold" value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
        <Field label="Kirish" hint="Dars nima haqida va nega muhim — 2-4 gap."><textarea className="input min-h-24" value={f.summary} onChange={(e) => set("summary", e.target.value)} /></Field>
        <Field label="O'quv maqsadlari"><StringListEditor value={f.objectives} onChange={(v) => set("objectives", v)} placeholder="Dars oxirida o'quvchi ... qila oladi" /></Field>
        <div className="grid gap-4 md:grid-cols-4">
          <Field label="Daraja">
            <select className="input" value={f.difficulty} onChange={(e) => set("difficulty", e.target.value as Difficulty)}>
              <option value="beginner">Boshlang&apos;ich</option>
              <option value="intermediate">O&apos;rta</option>
              <option value="advanced">Yuqori</option>
            </select>
          </Field>
          <Field label="Davomiyligi (daqiqa)"><input type="number" min={1} className="input" value={f.estimatedMinutes} onChange={(e) => set("estimatedMinutes", Number(e.target.value))} /></Field>
          <Field label="Tartib raqami"><input type="number" className="input" value={f.order} onChange={(e) => set("order", Number(e.target.value))} /></Field>
          <Field label="Oxirgi tekshirilgan sana"><input type="date" className="input" value={f.lastReviewedAt} onChange={(e) => set("lastReviewedAt", e.target.value)} /></Field>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Muallif"><input className="input" value={f.authorName} onChange={(e) => set("authorName", e.target.value)} /></Field>
          <Field label="Teglar (vergul bilan)" hint="Qidiruv va bog'liq darslar uchun"><input className="input" value={f.tags} onChange={(e) => set("tags", e.target.value)} placeholder="python, loops, beginner" /></Field>
        </div>
      </section>

      <section className="card space-y-4 p-6">
        <h2 className="font-bold">3. Video dars (YouTube)</h2>
        <p className="text-sm text-muted">Public yoki unlisted YouTube video havolasini qo&apos;ying. Video yuklab olinmaydi — u to&apos;g&apos;ridan-to&apos;g&apos;ri platformada ko&apos;rsatiladi.</p>
        <VideoField value={f.video} onChange={(v) => set("video", v)} />
      </section>

      <section className="card space-y-4 p-6">
        <h2 className="font-bold">4. Dars matni</h2>
        <p className="text-sm text-muted">Tavsiya etilgan tuzilma: Ta&apos;rif → Batafsil tushuntirish → Asosiy tushunchalar → Misollar → Kod → Keng tarqalgan xatolar → Xulosa. Formula: <code>$x^2$</code>, kod: <code>```python</code>.</p>
        <MarkdownEditor value={f.content} onChange={(v) => set("content", v)} />
      </section>

      <section className="card space-y-4 p-6">
        <h2 className="font-bold">5. Amaliy mashqlar</h2>
        <MarkdownEditor value={f.exercises} onChange={(v) => set("exercises", v)} minRows={8} />
      </section>

      <section className="card grid gap-6 p-6 md:grid-cols-2">
        <Field label="6. Qo'shimcha resurslar"><LinksEditor value={f.resources} onChange={(v) => set("resources", v)} /></Field>
        <Field label="7. Manbalar (references)"><LinksEditor value={f.references} onChange={(v) => set("references", v)} /></Field>
      </section>

      {isAdmin && !isNew && (
        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-bold"><ClipboardList className="h-5 w-5 text-electric" /> 8. Bilimni tekshirish (test)</h2>
          {existing.data?.quizzes.length ? (
            <ul className="mt-3 space-y-2">
              {existing.data.quizzes.map((q) => (
                <li key={q.id} className="flex items-center gap-3">
                  <StatusBadge s={q.status} />
                  <Link href={`/admin/quizzes/${q.id}`} className="font-medium text-electric hover:underline">{q.title} ({q.questions.length} savol)</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted">Bu darsga hali test biriktirilmagan.</p>
          )}
          <Link href={`/admin/quizzes/new?lesson=${id}`} className="btn-ghost mt-4">Test qo&apos;shish</Link>
        </section>
      )}
    </div>
  );
}

function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <Editor key={id} id={id} />;
}

export default function LessonEditorPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Page {...props} />
    </Suspense>
  );
}
