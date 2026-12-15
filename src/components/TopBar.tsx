import Link from "next/link";
import { BookOpen, Megaphone, Sparkles } from "lucide-react";
import ShinyText from "./reactbits/ShinyText";

/** Sarlavha ustidagi ingichka ma'lumot qatori */
export function TopBar() {
  return (
    <div className="hidden bg-black text-white/75 sm:block">
      <div className="container-page flex h-10 items-center justify-between text-[13px]">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-[#34d399]" />
          <ShinyText text="Learn Without Limits — barcha kurslar 100% bepul" color="rgba(255,255,255,0.75)" shineColor="#6ee7b7" speed={3} delay={4} shineWidth={35} />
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
    </div>
  );
}
