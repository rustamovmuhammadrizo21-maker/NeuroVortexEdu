import type { Metadata } from "next";
import { COURSES } from "@/content/structure";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = COURSES.find((x) => x.id === id);
  if (!c) return { title: "Kurs" };
  return { title: c.title, description: c.description, openGraph: { title: c.title, description: c.description } };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
