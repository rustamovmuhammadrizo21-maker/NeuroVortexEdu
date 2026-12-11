import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white dark:border-white/10 dark:bg-black">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-3 text-sm text-muted">Learn Without Limits. Sifatli ta&apos;lim — hamma uchun va bepul.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold">Akademiyalar</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/academies/english" className="hover:text-electric">English Academy</Link></li>
            <li><Link href="/academies/global" className="hover:text-electric">Global Academy</Link></li>
            <li><Link href="/academies/competitive-programming" className="hover:text-electric">Competitive Programming</Link></li>
            <li><Link href="/academies/computer-science" className="hover:text-electric">Computer Science</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold">Platforma</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/knowledge" className="hover:text-electric">Bilimlar bazasi</Link></li>
            <li><Link href="/videos" className="hover:text-electric">Video darslar</Link></li>
            <li><Link href="/resources" className="hover:text-electric">Resurslar</Link></li>
            <li><Link href="/announcements" className="hover:text-electric">E&apos;lonlar</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold">NeuroVortex</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/about" className="hover:text-electric">Biz haqimizda</Link></li>
            <li><Link href="/contact" className="hover:text-electric">Aloqa va ma&apos;lumot</Link></li>
            <li><Link href="/contact#privacy" className="hover:text-electric">Maxfiylik</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-muted dark:border-white/10">
        © {new Date().getFullYear()} NeuroVortex Edu · Think Deeper. Learn Smarter. Go Further.
      </div>
    </footer>
  );
}
