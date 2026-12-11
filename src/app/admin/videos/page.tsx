"use client";

import Link from "next/link";
import { useState } from "react";
import { Pencil, PlaySquare } from "lucide-react";
import { listAll, useAsync } from "@/lib/data";
import { StatusBadge } from "@/components/ContentBits";
import { AdminTitle, Modal, contentAction } from "@/components/admin/kit";
import { VideoField } from "@/components/admin/VideoField";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { Course, Lesson, VideoInfo } from "@/lib/types";

/** Darsning barcha maydonlarini saqlagan holda faqat videoni yangilaydi */
async function saveVideo(l: Lesson, video: VideoInfo | null) {
  const data = {
    moduleId: l.moduleId,
    title: l.title,
    summary: l.summary ?? "",
    objectives: l.objectives ?? [],
    content: l.content ?? "",
    exercises: l.exercises ?? "",
    video,
    resources: l.resources ?? [],
    references: l.references ?? [],
    tags: l.tags ?? [],
    difficulty: l.difficulty,
    estimatedMinutes: l.estimatedMinutes ?? 15,
    order: l.order ?? 0,
    authorName: l.authorName ?? "",
    ...(l.lastReviewedAt ? { lastReviewedAt: l.lastReviewedAt } : {}),
  };
  await contentAction({ action: "update", collection: "lessons", id: l.id, data });
}

function AttachVideo({ lesson, onClose, onSaved }: { lesson: Lesson; onClose: () => void; onSaved: () => void }) {
  const [video, setVideo] = useState<VideoInfo | null>(lesson.video ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <Modal title={`Video: ${lesson.title}`} onClose={onClose} wide>
      <VideoField value={video} onChange={setVideo} />
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <div className="mt-5 flex justify-end gap-2">
        <button className="btn-ghost" onClick={onClose}>Bekor qilish</button>
        <button
          className="btn-primary"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await saveVideo(lesson, video);
              onSaved();
            } catch (e) {
              setError(e instanceof Error ? e.message : String(e));
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? "Saqlanmoqda..." : "Saqlash"}
        </button>
      </div>
    </Modal>
  );
}

export default function AdminVideos() {
  const [tab, setTab] = useState<"with" | "without">("with");
  const [course, setCourse] = useState("");
  const [editing, setEditing] = useState<Lesson | null>(null);
  const { data, error, loading, reload } = useAsync(async () => {
    const [lessons, courses] = await Promise.all([listAll<Lesson>("lessons"), listAll<Course>("courses")]);
    return { lessons: lessons.filter((l) => l.status !== "archived"), courses };
  }, []);
  const list = (data?.lessons ?? []).filter((l) => (tab === "with" ? l.video : !l.video) && (!course || l.courseId === course));

  return (
    <>
      <AdminTitle title="Video boshqaruvi" text="Darslarga YouTube videolarini biriktirish. Akademiya → Kurs → Modul → Dars." />
      <div className="mb-5 flex flex-wrap gap-2">
        <button className={tab === "with" ? "btn-primary !py-2" : "btn-ghost !py-2"} onClick={() => setTab("with")}>Videoli darslar ({data?.lessons.filter((l) => l.video).length ?? 0})</button>
        <button className={tab === "without" ? "btn-primary !py-2" : "btn-ghost !py-2"} onClick={() => setTab("without")}>Videosiz darslar</button>
        <select className="input !w-auto max-w-72" value={course} onChange={(e) => setCourse(e.target.value)} aria-label="Kurs">
          <option value="">Barcha kurslar</option>
          {data?.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </div>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && list.length === 0 && <Empty title={tab === "with" ? "Hali video biriktirilmagan" : "Barcha darslarda video bor"} />}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((l) => (
          <div key={l.id} className="card overflow-hidden">
            {l.video ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={l.video.thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
            ) : (
              <div className="flex aspect-video items-center justify-center bg-light dark:bg-navy"><PlaySquare className="h-10 w-10 text-muted" /></div>
            )}
            <div className="space-y-2 p-4">
              <p className="text-xs text-electric">{data?.courses.find((c) => c.id === l.courseId)?.title}</p>
              <p className="font-semibold">{l.title}</p>
              {l.video?.title && <p className="truncate text-xs text-muted">▶ {l.video.title}</p>}
              <div className="flex items-center justify-between pt-1">
                <StatusBadge s={l.status} />
                <div className="flex gap-1">
                  <Link href={`/admin/lessons/${l.id}`} className="btn-ghost !px-2 !py-1.5" title="Darsni tahrirlash"><Pencil className="h-4 w-4" /></Link>
                  <button className="btn-primary !py-1.5 text-xs" onClick={() => setEditing(l)}>{l.video ? "Videoni almashtirish" : "Video biriktirish"}</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {editing && <AttachVideo lesson={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
    </>
  );
}
