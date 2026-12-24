import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Akademiyalar", template: "%s · NeuroVortex Edu" },
  description: "Ingliz tili, xorijda o'qish, dasturlash va kompyuter fanlari akademiyalari. Boshlang'ich darajadan, o'zbek tilida.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
