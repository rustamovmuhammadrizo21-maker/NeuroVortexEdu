import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bilimlar bazasi",
  description: "Barcha darslar bo'yicha qidiruv: dasturlash, ingliz tili, kompyuter fanlari va xorijda o'qish.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
