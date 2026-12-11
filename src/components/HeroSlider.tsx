"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const SLIDES = [
  {
    eyebrow: "NeuroVortex Edu · Bepul ta'lim platformasi",
    title: "Think Deeper. Learn Smarter.",
    text: "Ingliz tili, xorijda ta'lim, dasturlash va kompyuter fanlari — o'zbek tilida, tizimli va mutlaqo bepul.",
    primary: { href: "/register", label: "Bepul boshlash" },
    secondary: { href: "/academies", label: "Akademiyalar" },
  },
  {
    eyebrow: "Competitive Programming · Computer Science",
    title: "Algoritmlar bilan fikrlashni o'rganing",
    text: "Python va C++ da kod misollari, Big O, BFS, dinamik dasturlash va olimpiadaga tayyorgarlik.",
    primary: { href: "/academies/competitive-programming", label: "Dasturlashni boshlash" },
    secondary: { href: "/knowledge", label: "Bilimlar bazasi" },
  },
  {
    eyebrow: "English · Global Academy",
    title: "Xalqaro imkoniyatlarga yo'l oching",
    text: "IELTS, CEFR, SAT, Duolingo, grantlar va El-yurt umidi — rasmiy manbalarga tayangan ishonchli ma'lumot.",
    primary: { href: "/academies/global", label: "Global Academy" },
    secondary: { href: "/academies/english", label: "English Academy" },
  },
];

const FORMULAS = [
  { t: "∫ f(x) dx", c: "top-[14%] right-[30%]", r: "-8deg", d: "0s" },
  { t: "O(n log n)", c: "top-[10%] right-[6%]", r: "6deg", d: "1.2s" },
  { t: "a² + b² = c²", c: "top-[38%] right-[20%]", r: "4deg", d: "2.4s" },
  { t: "E = mc²", c: "top-[56%] right-[4%]", r: "-5deg", d: "0.6s" },
  { t: "for i in range(n):", c: "bottom-[16%] right-[24%]", r: "3deg", d: "1.8s" },
  { t: "∑ xᵢ", c: "top-[30%] right-[2%]", r: "-3deg", d: "3s" },
  { t: "sin²θ + cos²θ = 1", c: "bottom-[34%] right-[34%]", r: "2deg", d: "2s" },
];

/** Bosh sahifa hero: almashinuvchi slaydlar + yozilayotgan sarlavha + suzuvchi formulalar */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[i];

  // Sarlavhani harfma-harf "yozish" effekti
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    }, 45);
    return () => clearInterval(id);
  }, [slide.title]);

  // Slaydlarni avtomatik almashtirish
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), 7000);
    return () => clearTimeout(id);
  }, [i, paused]);

  return (
    <section
      className="nv-hero-bg relative overflow-hidden bg-white dark:bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="karusel"
    >
      <div className="nv-grid pointer-events-none absolute inset-0 opacity-70" />
      {FORMULAS.map((f) => (
        <span
          key={f.t}
          className={`nv-float pointer-events-none absolute hidden font-mono text-lg font-semibold text-emerald/25 select-none lg:block xl:text-2xl ${f.c}`}
          style={{ ["--r" as string]: f.r, animationDelay: f.d }}
          aria-hidden="true"
        >
          {f.t}
        </span>
      ))}

      <div className="container-page relative pt-20 pb-28 sm:pt-28 sm:pb-36">
        <div key={i} className="nv-anim-in max-w-3xl">
          <span className="inline-block rounded-full border border-emerald/30 bg-emerald/5 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-emerald uppercase sm:text-xs">
            {slide.eyebrow}
          </span>
          <h1 className="mt-6 min-h-[2.3em] text-4xl leading-[1.12] font-extrabold tracking-tight sm:text-6xl lg:text-[68px]" aria-label={slide.title}>
            <span aria-hidden="true">
              {typed}
              <span className="nv-caret ml-1 inline-block h-[0.9em] w-[4px] translate-y-[0.1em] rounded-sm bg-emerald" />
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">{slide.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={slide.primary.href} className="btn-primary !rounded-2xl !px-7 !py-4 text-base">
              {slide.primary.label} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href={slide.secondary.href} className="btn-ghost !rounded-2xl !px-7 !py-4 text-base">
              {slide.secondary.label}
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-2" role="tablist" aria-label="Slaydlar">
          {SLIDES.map((s, k) => (
            <button
              key={k}
              role="tab"
              aria-selected={k === i}
              aria-label={`${k + 1}-slayd: ${s.title}`}
              onClick={() => setI(k)}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-9 bg-emerald" : "w-2.5 bg-neutral-300 hover:bg-neutral-400 dark:bg-white/25"}`}
            />
          ))}
        </div>

        <a
          href="#stats"
          aria-label="Pastga"
          className="absolute right-6 bottom-24 hidden h-12 w-12 items-center justify-center rounded-full border border-neutral-300 text-muted transition hover:border-emerald hover:text-emerald sm:flex dark:border-white/20"
        >
          <ChevronDown className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
