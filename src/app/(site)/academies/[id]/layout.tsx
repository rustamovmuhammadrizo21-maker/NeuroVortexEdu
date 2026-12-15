import type { Metadata } from "next";
import { ACADEMIES } from "@/content/academies";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const a = ACADEMIES.find((x) => x.id === id);
  if (!a) return { title: "Akademiya" };
  return { title: a.title, description: a.description, openGraph: { title: a.title, description: a.description } };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
