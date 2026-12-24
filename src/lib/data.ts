"use client";

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  type QueryConstraint,
} from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase/client";
import type {
  Academy,
  Announcement,
  Course,
  Enrollment,
  Lesson,
  LessonProgress,
  Module,
  Quiz,
  QuizAttempt,
  Resource,
} from "@/lib/types";

type WithId = { id: string };

function byOrder<T extends { order?: number }>(a: T, b: T) {
  return (a.order ?? 0) - (b.order ?? 0);
}

async function list<T extends WithId>(col: string, ...c: QueryConstraint[]): Promise<T[]> {
  const snap = await getDocs(query(collection(db(), col), ...c));
  return snap.docs.map((d) => ({ ...(d.data() as Omit<T, "id">), id: d.id }) as T);
}

/** Faqat nashr etilgan kontent (oddiy foydalanuvchilar uchun Security Rules shuni talab qiladi) */
export async function listPublished<T extends WithId & { order?: number }>(
  col: string,
  filters: Record<string, string> = {},
): Promise<T[]> {
  const c = [where("status", "==", "published"), ...Object.entries(filters).map(([k, v]) => where(k, "==", v))];
  return (await list<T>(col, ...c)).sort(byOrder);
}

/** Sahifa endi ochilganda Firebase sessiyani tiklab bo'lguncha kutadi */
async function signedIn() {
  await auth().authStateReady();
  return Boolean(auth().currentUser);
}

/** Darslar ro'yxati: tizimga kirgan bo'lsa to'liq, mehmon uchun matnsiz qisqa ro'yxat */
async function lessonList(filters: Record<string, string> = {}): Promise<Lesson[]> {
  if (await signedIn()) return listPublished<Lesson>("lessons", filters);
  return lessonIndex(filters);
}

async function lessonIndex(filters: Record<string, string>): Promise<Lesson[]> {
  const res = await fetch(`/api/lesson-index?${new URLSearchParams(filters)}`);
  if (!res.ok) throw new Error("Darslar ro'yxatini yuklab bo'lmadi");
  return ((await res.json()) as { lessons: Lesson[] }).lessons;
}

/** Admin uchun: barcha holatlardagi kontent */
export async function listAll<T extends WithId & { order?: number }>(
  col: string,
  filters: Record<string, string> = {},
): Promise<T[]> {
  const c = Object.entries(filters).map(([k, v]) => where(k, "==", v));
  return (await list<T>(col, ...c)).sort(byOrder);
}

export async function getById<T extends WithId>(col: string, id: string): Promise<T | null> {
  try {
    const s = await getDoc(doc(db(), col, id));
    return s.exists() ? ({ ...(s.data() as Omit<T, "id">), id: s.id } as T) : null;
  } catch (e) {
    // Nashr etilmagan hujjat uchun Security Rules "permission-denied" qaytaradi
    if ((e as { code?: string }).code === "permission-denied") return null;
    throw e;
  }
}

export const api = {
  academies: () => listPublished<Academy>("academies"),
  academy: (id: string) => getById<Academy>("academies", id),
  courses: (academyId?: string) => listPublished<Course>("courses", academyId ? { academyId } : {}),
  course: (id: string) => getById<Course>("courses", id),
  modules: (courseId: string) => listPublished<Module>("modules", { courseId }),
  module: (id: string) => getById<Module>("modules", id),
  lessonsByCourse: (courseId: string) => lessonList({ courseId }),
  lessonsByModule: (moduleId: string) => lessonList({ moduleId }),
  allLessons: () => lessonList(),
  /** Mehmon ham ko'ra oladigan qisqa ma'lumot (sarlavha, tavsif), dars matnisiz */
  lessonPreview: async (id: string) => (await lessonIndex({ id }))[0] ?? null,
  lesson: (id: string) => getById<Lesson>("lessons", id),
  quizzesForLesson: (lessonId: string) => listPublished<Quiz & { order?: number }>("quizzes", { lessonId }),
  /** Testlar faqat tizimga kirganlarga ochiq */
  quizzesForCourse: async (courseId: string) =>
    (await signedIn()) ? listPublished<Quiz & { order?: number }>("quizzes", { courseId }) : [],
  quiz: (id: string) => getById<Quiz>("quizzes", id),
  resources: () => listPublished<Resource>("resources"),
  announcements: async () =>
    (await listPublished<Announcement>("announcements")).sort(
      (a, b) => Number(b.pinned) - Number(a.pinned) || (b.publishedAt ?? 0) - (a.publishedAt ?? 0),
    ),
};

// ---------- O'quvchi ma'lumotlari ----------
export async function myEnrollments(uid: string) {
  return list<Enrollment>("enrollments", where("userId", "==", uid));
}
export async function enroll(uid: string, courseId: string) {
  await setDoc(doc(db(), "enrollments", `${uid}_${courseId}`), { userId: uid, courseId, enrolledAt: Date.now() });
}
export async function unenroll(uid: string, courseId: string) {
  await deleteDoc(doc(db(), "enrollments", `${uid}_${courseId}`));
}
export async function myProgress(uid: string, courseId?: string) {
  const c = [where("userId", "==", uid)];
  if (courseId) c.push(where("courseId", "==", courseId));
  return list<LessonProgress>("lessonProgress", ...c);
}
export async function setLessonCompleted(uid: string, lesson: Pick<Lesson, "id" | "courseId">, completed: boolean) {
  await setDoc(doc(db(), "lessonProgress", `${uid}_${lesson.id}`), {
    userId: uid,
    lessonId: lesson.id,
    courseId: lesson.courseId,
    completed,
    completedAt: Date.now(),
  });
}
export async function myAttempts(uid: string) {
  return (await list<QuizAttempt>("quizAttempts", where("userId", "==", uid))).sort((a, b) => b.createdAt - a.createdAt);
}

// ---------- Umumiy hook ----------
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(fn, deps);
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    run()
      .then((d) => alive && setData(d))
      .catch((e: unknown) => {
        console.error(e);
        if (alive) setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [run, tick]);
  return { data, error, loading, reload: () => setTick((t) => t + 1), setData };
}
