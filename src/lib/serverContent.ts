import "server-only";
import { ACADEMIES } from "@/content/academies";
import { LESSONS } from "@/content/generated";
import { COURSES, type SeedCourse } from "@/content/structure";
import { adminConfigured, adminDb } from "@/lib/firebase/admin";
import { stripLesson } from "@/lib/lessonStrip";
import type { Academy, Course, Lesson, Module } from "@/lib/types";

/**
 * Sahifaning birinchi HTML'i uchun ochiq ma'lumot. Qidiruv tizimlari Firestore'dan ham,
 * /api'dan ham o'qiy olmaydi, shuning uchun nom, tavsif va ro'yxatlar serverda tayyorlanadi.
 * Baza javob bermasa, repozitoriydagi kontent ishlatiladi. Dars matni hech qachon qaytarilmaydi.
 */
export type AcademyData = { academy: Academy; courses: Course[] };
export type CourseData = { course: Course; academy: Academy | null; modules: Module[]; lessons: Lesson[] };

const ID = /^[a-z0-9][a-z0-9-]{1,80}$/i;
const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order;

async function fromDb<T>(label: string, read: () => Promise<T>, fallback: () => T): Promise<T> {
  if (!adminConfigured()) return fallback();
  try {
    return await read();
  } catch (e) {
    console.error(`serverContent/${label}`, e);
    return fallback();
  }
}

type Doc = FirebaseFirestore.DocumentData;

const toAcademy = (id: string, d: Doc): Academy => ({
  id,
  title: d.title,
  shortTitle: d.shortTitle ?? "",
  description: d.description ?? "",
  purpose: d.purpose ?? "",
  icon: d.icon ?? "",
  color: d.color ?? "",
  order: d.order ?? 0,
  status: "published",
});

const toCourse = (id: string, d: Doc): Course => ({
  id,
  academyId: d.academyId,
  title: d.title,
  description: d.description ?? "",
  thumbnailUrl: d.thumbnailUrl ?? "",
  difficulty: d.difficulty,
  objectives: d.objectives ?? [],
  order: d.order ?? 0,
  status: "published",
});

const toModule = (id: string, d: Doc): Module => ({
  id,
  courseId: d.courseId,
  academyId: d.academyId ?? "",
  title: d.title,
  description: d.description ?? "",
  order: d.order ?? 0,
  status: "published",
});

async function one<T>(col: string, id: string, map: (id: string, d: Doc) => T): Promise<T | null> {
  const s = await adminDb().collection(col).doc(id).get();
  const d = s.data();
  return d && d.status === "published" ? map(s.id, d) : null;
}

async function many<T extends { order: number }>(col: string, key: string, value: string, map: (id: string, d: Doc) => T) {
  const s = await adminDb().collection(col).where("status", "==", "published").where(key, "==", value).get();
  return s.docs.map((d) => map(d.id, d.data())).sort(byOrder);
}

// ---------- Repozitoriydagi zaxira nusxa ----------
function staticLessons(c: SeedCourse): Lesson[] {
  const modules = new Set(c.modules.map((m) => m.id));
  return LESSONS.filter((l) => (l.status ?? "published") === "published" && modules.has(l.module))
    .map((l) =>
      stripLesson(l.id, {
        ...l,
        video: null,
        moduleId: l.module,
        courseId: c.id,
        academyId: c.academyId,
        estimatedMinutes: l.minutes,
        status: "published",
      }),
    )
    .sort(byOrder);
}

const staticCourse = (c: SeedCourse, i: number) => toCourse(c.id, { ...c, order: i });

function staticAcademy(id: string): Academy | null {
  const a = ACADEMIES.find((x) => x.id === id);
  return a ? toAcademy(a.id, a) : null;
}

// ---------- Sahifalar ----------
export async function academyData(id: string): Promise<AcademyData | null> {
  if (!ID.test(id)) return null;
  return fromDb<AcademyData | null>(
    "academy",
    async () => {
      const academy = await one("academies", id, toAcademy);
      return academy && { academy, courses: await many("courses", "academyId", id, toCourse) };
    },
    () => {
      const academy = staticAcademy(id);
      return academy && { academy, courses: COURSES.filter((c) => c.academyId === id && staticLessons(c).length > 0).map(staticCourse) };
    },
  );
}

export async function courseData(id: string): Promise<CourseData | null> {
  if (!ID.test(id)) return null;
  return fromDb<CourseData | null>(
    "course",
    async () => {
      const course = await one("courses", id, toCourse);
      if (!course) return null;
      const [academy, modules, lessons] = await Promise.all([
        one("academies", course.academyId, toAcademy),
        many("modules", "courseId", id, toModule),
        many("lessons", "courseId", id, stripLesson),
      ]);
      return { course, academy, modules, lessons };
    },
    () => {
      const c = COURSES.find((x) => x.id === id);
      const lessons = c ? staticLessons(c) : [];
      if (!c || !lessons.length) return null;
      return {
        course: staticCourse(c, 0),
        academy: staticAcademy(c.academyId),
        modules: c.modules.map((m, i) => toModule(m.id, { ...m, courseId: c.id, academyId: c.academyId, order: i })),
        lessons,
      };
    },
  );
}

export async function lessonPreviewData(id: string): Promise<Lesson | null> {
  if (!ID.test(id)) return null;
  return fromDb<Lesson | null>(
    "lesson",
    () => one("lessons", id, stripLesson),
    () => COURSES.flatMap(staticLessons).find((l) => l.id === id) ?? null,
  );
}
