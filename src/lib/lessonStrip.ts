import type { Lesson } from "@/lib/types";

/** Mehmonga ko'rsatiladigan qism: sarlavha, tavsif, tartib. Dars matni, mashqlar va manbalar bu yerdan chiqmaydi. */
export function stripLesson(id: string, d: Record<string, unknown>): Lesson {
  return {
    id,
    moduleId: d.moduleId,
    courseId: d.courseId,
    academyId: d.academyId,
    title: d.title,
    summary: d.summary ?? "",
    objectives: d.objectives ?? [],
    content: "",
    exercises: "",
    video: d.video ?? null,
    resources: [],
    references: [],
    tags: d.tags ?? [],
    difficulty: d.difficulty,
    estimatedMinutes: d.estimatedMinutes ?? 0,
    order: d.order ?? 0,
    status: d.status,
    authorName: d.authorName ?? "",
    lastReviewedAt: d.lastReviewedAt ?? "",
  } as unknown as Lesson;
}
