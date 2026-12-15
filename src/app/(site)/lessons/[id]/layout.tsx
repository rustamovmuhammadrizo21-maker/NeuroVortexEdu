import type { Metadata } from "next";
import { publishedLesson } from "@/lib/lessonMeta";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const l = publishedLesson(id);
  // Qoralama yoki admin panelda yaratilgan darslar uchun umumiy sarlavha (qoralama mazmuni oshkor qilinmaydi)
  if (!l) return { title: "Dars" };
  return {
    title: l.title,
    description: l.summary,
    openGraph: { type: "article", title: l.title, description: l.summary },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
