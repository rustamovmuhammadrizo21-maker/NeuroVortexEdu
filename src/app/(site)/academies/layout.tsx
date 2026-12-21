import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Akademiyalar",
  description: "Ingliz tili, xorijda o'qish, dasturlash va kompyuter fanlari akademiyalari. Boshlang'ich darajadan, o'zbek tilida.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
