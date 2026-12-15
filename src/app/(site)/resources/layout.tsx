import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resurslar",
  description: "Foydali bepul manbalar va rasmiy saytlarga havolalar.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
