import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Akademiyalar",
  description: "English, Global, Competitive Programming va Computer Science akademiyalari — boshlang'ich darajadan, o'zbek tilida.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
