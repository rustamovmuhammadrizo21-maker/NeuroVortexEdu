import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = { title: "Sahifa topilmadi" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <LogoMark className="h-14 w-14" />
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="text-muted">Sahifa topilmadi yoki hali nashr etilmagan.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Bosh sahifaga qaytish</Link>
        <Link href="/knowledge" className="btn-ghost">Dars qidirish</Link>
      </div>
    </main>
  );
}
