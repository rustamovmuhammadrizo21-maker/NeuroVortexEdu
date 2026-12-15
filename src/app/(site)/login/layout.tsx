import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kirish",
  description: "NeuroVortex Edu hisobingizga kiring.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
