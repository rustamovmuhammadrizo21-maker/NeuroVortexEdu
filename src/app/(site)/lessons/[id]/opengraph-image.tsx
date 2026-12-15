import { ogImage, OG_SIZE } from "@/lib/og";
import { publishedLesson, lessonCourseTitle } from "@/lib/lessonMeta";

export const alt = "NeuroVortex Edu darsi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = publishedLesson(id);
  if (!l) return ogImage({ eyebrow: "Dars", title: "NeuroVortex Edu", subtitle: "O'zbek tilidagi bepul ta'lim platformasi" });
  return ogImage({ eyebrow: `${lessonCourseTitle(l.module)} · ${l.minutes} daqiqa`, title: l.title });
}
