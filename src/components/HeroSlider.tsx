"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const DURATION = 7000; // har bir slayd (ms)

const SLIDES = [
  {
    img: "/hero/hero-1",
    eyebrow: "Bepul ta'lim platformasi",
    title: "Dasturlash, ingliz tili va xorijda o'qish — noldan, o'zbek tilida",
    text: "Har bir dars sodda tushuntirish, misollar va qisqa test bilan. Ro'yxatdan o'tish va barcha darslar bepul.",
    primary: { href: "/register", label: "Bepul boshlash" },
    secondary: { href: "/academies", label: "Akademiyalar" },
  },
  {
    img: "/hero/hero-2",
    eyebrow: "Dasturlash",
    title: "Dasturlashni noldan boshlang",
    text: "Birinchi dastur, kiritish va chiqarish, A + B masalasi va shartlar — Python tilida, qadam-baqadam.",
    primary: { href: "/academies/competitive-programming", label: "Dasturlashni boshlash" },
    secondary: { href: "/lessons/cp-what-is-programming", label: "Birinchi dars" },
  },
  {
    img: "/hero/hero-3",
    eyebrow: "Kompyuter fanlari",
    title: "Kompyuter qanday ishlashini tushuning",
    text: "Protsessor, xotira, operatsion tizim, bit va bayt hamda internet — oddiy o'xshatishlar bilan tushuntiriladi.",
    primary: { href: "/academies/computer-science", label: "Computer Science" },
    secondary: { href: "/lessons/cs-what-is-computer", label: "Birinchi dars" },
  },
  {
    img: "/hero/hero-4",
    eyebrow: "Olimpiada masalalari",
    title: "Birinchi masalangizni yeching",
    text: "Olimpiada masalasi qanday o'qiladi, tekshiruvchi tizim qanday ishlaydi va A + B ni qanday yuborish kerak.",
    primary: { href: "/lessons/cp-a-plus-b", label: "A + B darsi" },
    secondary: { href: "/knowledge", label: "Bilimlar bazasi" },
  },
  {
    img: "/hero/hero-5",
    eyebrow: "Ingliz tili va xorijda o'qish",
    title: "Ingliz tilini alifbodan boshlang",
    text: "Ingliz tilini alifbodan boshlang va xorijda o'qishning asosiy tushunchalarini o'rganing — rasmiy manbalarga tayangan holda.",
    primary: { href: "/academies/global", label: "Global Academy" },
    secondary: { href: "/academies/english", label: "English Academy" },
  },
];

/** Bosh sahifa hero: fon rasmlari silliq almashadi, matn yumshoq paydo bo'ladi */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[i];

  const go = useCallback((k: number) => setI((k + SLIDES.length) % SLIDES.length), []);

  // "Harakatni kamaytirish" yoqilgan bo'lsa, slaydlar o'zi almashmaydi
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  // Avtomatik almashish
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(id);
  }, [i, paused, go]);

  return (
    <section
      className="relative isolate overflow-hidden bg-black text-white"
      aria-roledescription="karusel"
      aria-label="Asosiy slaydlar"
    >
      {/* Fon rasmlari — silliq almashinadi */}
      {SLIDES.map((s, k) => (
        <picture key={s.img} className={`absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-out ${k === i ? "opacity-100" : "opacity-0"}`}>
          <source media="(max-width: 767px)" srcSet={`${s.img}-sm.webp`} />
          <img
            src={`${s.img}.webp`}
            alt=""
            className="h-full w-full object-cover"
            fetchPriority={k === 0 ? "high" : "low"}
            decoding="async"
          />
        </picture>
      ))}
      {/* Matn o'qilishi uchun qorong'i qatlam + emerald nur */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_0%_100%,rgba(16,185,129,0.28),transparent_70%)]" />

      <div className="container-page relative flex min-h-[540px] flex-col justify-center pt-12 pb-32 sm:min-h-[640px] sm:pt-20 sm:pb-36 lg:min-h-[min(calc(100vh-120px),760px)]">
        <div key={i} className="max-w-3xl">
          <p className="nv-anim-in text-sm font-semibold text-[#34d399]">{slide.eyebrow}</p>
          <h1
            className="nv-anim-in mt-3 text-[2rem] leading-[1.1] font-extrabold tracking-tight text-balance drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] sm:mt-4 sm:text-5xl lg:text-6xl"
          >
            {slide.title}
          </h1>
          <p className="nv-anim-in mt-4 max-w-2xl text-base text-white/80 [animation-delay:150ms] sm:mt-5 sm:text-xl">{slide.text}</p>
          <div className="nv-anim-in mt-7 flex flex-wrap gap-2.5 [animation-delay:300ms] sm:mt-9 sm:gap-3">
            <Link
              href={slide.primary.href}
              className="btn !rounded-2xl bg-[#10b981] !px-5 !py-3.5 text-[15px] text-black shadow-lg shadow-[#10b981]/30 hover:bg-[#34d399] sm:!px-7 sm:!py-4 sm:text-base"
            >
              {slide.primary.label} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href={slide.secondary.href}
              className="btn !rounded-2xl border border-white/30 bg-white/5 !px-5 !py-3.5 text-[15px] text-white backdrop-blur-md hover:bg-white/15 sm:!px-7 sm:!py-4 sm:text-base"
            >
              {slide.secondary.label}
            </Link>
          </div>
        </div>

        {/* Boshqaruv: progress nuqtalar + oldingi/keyingi */}
        <div className="absolute inset-x-4 bottom-14 flex items-center justify-between gap-3 sm:inset-x-6 sm:bottom-24 lg:inset-x-8">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slaydlar">
            {SLIDES.map((s, k) => (
              <button
                key={k}
                role="tab"
                aria-selected={k === i}
                aria-label={`${k + 1}-slayd: ${s.title}`}
                onClick={() => go(k)}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all ${k === i ? "w-14 bg-white/25" : "w-2.5 bg-white/40 hover:bg-white/70"}`}
              >
                {k === i && (
                  <span
                    key={`${i}-${paused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-[#10b981]"
                    style={{
                      width: paused ? "100%" : undefined,
                      animation: paused ? "none" : `nv-progress ${DURATION}ms linear forwards`,
                    }}
                  />
                )}
              </button>
            ))}
            <span className="ml-3 hidden font-mono text-sm whitespace-nowrap text-white/60 sm:inline">
              {String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Slaydlarni davom ettirish" : "Slaydlarni to'xtatish"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition hover:border-[#10b981] hover:text-[#34d399] sm:h-12 sm:w-12"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              onClick={() => go(i - 1)}
              aria-label="Oldingi slayd"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition hover:border-[#10b981] hover:text-[#34d399] sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(i + 1)}
              aria-label="Keyingi slayd"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition hover:border-[#10b981] hover:text-[#34d399] sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <a
              href="#academies"
              aria-label="Pastga"
              className="ml-2 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 transition hover:border-[#10b981] hover:text-[#34d399] sm:flex"
            >
              <ChevronDown className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
