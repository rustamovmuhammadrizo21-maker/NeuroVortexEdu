import Link from "next/link";
import { ArrowRight, Camera, Mail, Phone, Send } from "lucide-react";
import { CONTACT } from "@/content/contact";
import { LogoMark } from "./Logo";

const COLS = [
  {
    title: "Akademiyalar",
    links: [
      ["/academies/english", "Ingliz tili"],
      ["/academies/global", "Xorijda o'qish"],
      ["/academies/competitive-programming", "Dasturlash"],
      ["/academies/computer-science", "Kompyuter fanlari"],
    ],
  },
  {
    title: "Platforma",
    links: [
      ["/knowledge", "Bilimlar bazasi"],
      ["/videos", "Video darslar"],
      ["/resources", "Resurslar"],
      ["/announcements", "E'lonlar"],
    ],
  },
  {
    title: "NeuroVortex",
    links: [
      ["/about", "Biz haqimizda"],
      ["/contact", "Aloqa va ma'lumot"],
      ["/privacy", "Maxfiylik siyosati"],
      ["/terms", "Foydalanish shartlari"],
      ["/register", "Ro'yxatdan o'tish"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-0 border-t border-white/10 bg-black text-white">
      <div className="container-page relative grid grid-cols-2 gap-x-6 gap-y-10 pt-16 pb-12 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-12">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <span className="text-xl font-extrabold tracking-tight">
              Neuro<span className="text-[#34d399]">Vortex</span> <span className="text-xs font-bold tracking-widest text-[#34d399]">EDU</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Ingliz tili, xorijda o&apos;qish, dasturlash va kompyuter fanlari. O&apos;zbek tilida, noldan.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-white/70">
            <li>
              <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#34d399]">
                <Send className="h-4 w-4 text-[#34d399]" aria-hidden="true" /> {CONTACT.telegram.handle}
              </a>
            </li>
            <li>
              <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#34d399]">
                <Camera className="h-4 w-4 text-[#34d399]" aria-hidden="true" /> Instagram: {CONTACT.instagram.handle}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 break-all hover:text-[#34d399]">
                <Mail className="h-4 w-4 shrink-0 text-[#34d399]" aria-hidden="true" /> {CONTACT.email}
              </a>
            </li>
            {CONTACT.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-flex items-center gap-2 hover:text-[#34d399]">
                  <Phone className="h-4 w-4 text-[#34d399]" aria-hidden="true" /> {p.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/register" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#10b981] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#34d399]">
            Boshlash <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-bold text-white">{c.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-white/60 transition hover:text-[#34d399]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} NeuroVortex Edu. Barcha huquqlar himoyalangan.</span>
        </div>
      </div>
    </footer>
  );
}
