"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const DURATION = 7000; // har bir slayd (ms)

const SLIDES = [
  {
    img: "/hero/hero-1",
    eyebrow: "NeuroVortex Edu · Bepul ta'lim platformasi",
    title: "Think Deeper. Learn Smarter.",
    text: "Ingliz tili, xorijda ta'lim, dasturlash va kompyuter fanlari — o'zbek tilida, tizimli va mutlaqo bepul.",
    primary: { href: "/register", label: "Bepul boshlash" },
    secondary: { href: "/academies", label: "Akademiyalar" },
  },
  {
    img: "/hero/hero-2",
    eyebrow: "Competitive Programming Academy",
    title: "Algoritmlar bilan fikrlashni o'rganing",
    text: "Graflar, daraxtlar, eng qisqa yo'llar va dinamik dasturlash — Python va C++ dagi kod misollari bilan.",
    primary: { href: "/academies/competitive-programming", label: "Dasturlashni boshlash" },
    secondary: { href: "/lessons/breadth-first-search", label: "BFS darsi" },
  },
  {
    img: "/hero/hero-3",
    eyebrow: "Computer Science Academy",
    title: "Sun'iy intellektni ichidan tushuning",
    text: "Chiziqli algebra, mantiq, neyron tarmoqlar va mashinali o'qitish — oddiy tushuntirish va amaliy misollar bilan.",
    primary: { href: "/academies/computer-science", label: "Computer Science" },
    secondary: { href: "/lessons/ai-and-ml-types", label: "SI va ML turlari" },
  },
  {
    img: "/hero/hero-4",
    eyebrow: "Olimpiada va musobaqalar",
    title: "Codeforces, ICPC va IOI sari",
    text: "Platformalar, reyting tizimi va bosqichma-bosqich yo'l xaritasi bilan sport dasturlashga tayyorlaning.",
    primary: { href: "/lessons/cp-platforms-roadmap", label: "Yo'l xaritasi" },
    secondary: { href: "/knowledge", label: "Bilimlar bazasi" },
  },
  {
    img: "/hero/hero-5",
    eyebrow: "English · Global Academy",
    title: "Go Further — dunyo sizni kutmoqda",
    text: "IELTS, CEFR, SAT, Duolingo, grantlar va El-yurt umidi — rasmiy manbalarga tayangan ishonchli ma'lumot.",
    primary: { href: "/academies/global", label: "Global Academy" },
    secondary: { href: "/academies/english", label: "English Academy" },
  },
];

/** Bosh sahifa hero: fon rasmlari almashadi, matn animatsiya bilan yoziladi */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const slide = SLIDES[i];

  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const go = useCallback((k: number) => setI((k + SLIDES.length) % SLIDES.length), []);

  // Sarlavhani harfma-harf yozish
  useEffect(() => {
    if (reduce) {
      setTyped(slide.title);
      return;
    }
    setTyped("");
    let k = 0;
    const id = setInterval(() => {
      k++;
      setTyped(slide.title.slice(0, k));
      if (k >= slide.title.length) clearInterval(id);
    }, 42);
    return () => clearInterval(id);
  }, [slide.title, reduce]);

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
      {/* Fon rasmlari — silliq almashinadi, sekin yaqinlashadi (Ken Burns) */}
      {SLIDES.map((s, k) => (
        <picture key={s.img} className={`absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-out ${k === i ? "opacity-100" : "opacity-0"}`}>
          <source media="(max-width: 767px)" srcSet={`${s.img}-sm.webp`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${s.img}.webp`}
            alt=""
            className={`h-full w-full object-cover ${k === i && !reduce ? "nv-kenburns" : ""}`}
            fetchPriority={k === 0 ? "high" : "low"}
            decoding="async"
          />
        </picture>
      ))}
      {/* Matn o'qilishi uchun qorong'i qatlam + emerald nur */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_0%_100%,rgba(16,185,129,0.28),transparent_70%)]" />

      <div className="container-page relative flex min-h-[680px] flex-col justify-center pt-16 pb-44 sm:pt-20 sm:pb-36 sm:min-h-[720px] lg:min-h-[calc(100vh-120px)]">
        <div key={i} className="max-w-3xl">
          <span className="nv-anim-in inline-block rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md sm:text-xs">
            {slide.eyebrow}
          </span>
          <h1
            className="mt-6 min-h-[2.3em] text-4xl leading-[1.1] font-extrabold tracking-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] sm:text-6xl lg:text-7xl"
            aria-live="polite"
            aria-label={slide.title}
          >
            <span aria-hidden="true">
              {typed}
              <span className="nv-caret ml-1 inline-block h-[0.85em] w-[5px] translate-y-[0.08em] rounded-sm bg-[#10b981]" />
            </span>
          </h1>
          <p className="nv-anim-in mt-5 max-w-2xl text-lg text-white/80 [animation-delay:250ms] sm:text-xl">{slide.text}</p>
          <div className="nv-anim-in mt-9 flex flex-wrap gap-3 [animation-delay:450ms]">
            <Link
              href={slide.primary.href}
              className="btn !rounded-2xl bg-[#10b981] !px-7 !py-4 text-base text-black shadow-lg shadow-[#10b981]/30 hover:bg-[#34d399]"
            >
              {slide.primary.label} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href={slide.secondary.href}
              className="btn !rounded-2xl border border-white/30 bg-white/5 !px-7 !py-4 text-base text-white backdrop-blur-md hover:bg-white/15"
            >
              {slide.secondary.label}
            </Link>
          </div>
        </div>

        {/* Boshqaruv: progress nuqtalar + oldingi/keyingi */}
        <div className="absolute inset-x-4 bottom-24 flex items-center justify-between sm:inset-x-6 lg:inset-x-8">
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
            <span className="ml-3 font-mono text-sm text-white/60">
              {String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Slaydlarni davom ettirish" : "Slaydlarni to'xtatish"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition hover:border-[#10b981] hover:text-[#34d399]"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              onClick={() => go(i - 1)}
              aria-label="Oldingi slayd"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition hover:border-[#10b981] hover:text-[#34d399]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(i + 1)}
              aria-label="Keyingi slayd"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md transition hover:border-[#10b981] hover:text-[#34d399]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <a
              href="#stats"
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
