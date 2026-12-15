import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video darslar",
  description: "Platformadagi video darslar — sahifaning o'zida, matn va testlar bilan.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
