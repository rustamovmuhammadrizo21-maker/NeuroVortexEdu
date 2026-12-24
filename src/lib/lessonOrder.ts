import { COURSES } from "@/content/structure";

const MODULE_ORDER = new Map(COURSES.flatMap((c) => c.modules).map((m, i) => [m.id, i]));

/** Darslarni o'qish tartibida saralaydi: akademiya, kurs, modul, dars */
export function byStudyOrder(a: { moduleId: string; order: number }, b: { moduleId: string; order: number }) {
  return (MODULE_ORDER.get(a.moduleId) ?? 9999) - (MODULE_ORDER.get(b.moduleId) ?? 9999) || a.order - b.order;
}
