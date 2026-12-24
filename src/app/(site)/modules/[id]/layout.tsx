import type { Metadata } from "next";
import { COURSES } from "@/content/structure";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const m = COURSES.flatMap((c) => c.modules).find((x) => x.id === id);
  return m ? { title: m.title, description: m.description } : { title: "Modul" };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
