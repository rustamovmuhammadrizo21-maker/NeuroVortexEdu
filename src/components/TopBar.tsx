import Link from "next/link";
import { BookOpen, Megaphone, Sparkles } from "lucide-react";

/** Sarlavha ustidagi ingichka ma'lumot qatori */
export function TopBar() {
  return (
    <aside aria-label="Qo'shimcha havolalar" className="hidden bg-black text-white/75 sm:block">
      <div className="container-page flex h-10 items-center justify-between text-[13px]">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-[#34d399]" />
          <span className="text-white/75">Barcha kurslar va darslar bepul</span>
        </span>
        <div className="flex items-center gap-5">
          <Link href="/knowledge" className="inline-flex items-center gap-1.5 hover:text-[#34d399]">
            <BookOpen className="h-3.5 w-3.5" /> Bilimlar bazasi
          </Link>
          <Link href="/announcements" className="inline-flex items-center gap-1.5 hover:text-[#34d399]">
            <Megaphone className="h-3.5 w-3.5" /> E&apos;lonlar
          </Link>
          <Link href="/contact" className="hover:text-[#34d399]">
            Aloqa
          </Link>
        </div>
      </div>
    </aside>
  );
}
