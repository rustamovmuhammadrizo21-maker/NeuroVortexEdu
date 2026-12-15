import { LESSONS } from "@/content/generated";
import { COURSES } from "@/content/structure";

/** Repozitoriydagi nashr etilgan dars (qoralamalar qaytarilmaydi) */
export function publishedLesson(id: string) {
  return LESSONS.find((l) => l.id === id && (l.status ?? "published") === "published") ?? null;
}

export function lessonCourseTitle(moduleId: string) {
  return COURSES.find((c) => c.modules.some((m) => m.id === moduleId))?.title ?? "NeuroVortex Edu";
}
