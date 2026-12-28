import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ro'yxatdan o'tish",
  description: "Email yoki Google orqali hisob oching.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
