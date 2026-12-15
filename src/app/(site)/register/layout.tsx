import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ro'yxatdan o'tish",
  description: "Bepul hisob oching — email yoki Google orqali.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
