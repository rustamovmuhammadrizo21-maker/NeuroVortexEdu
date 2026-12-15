import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  ClipboardCheck,
  Gift,
  PlayCircle,
  ShieldCheck,
  Target,
  UserPlus,
} from "lucide-react";
import { ACADEMIES } from "@/content/academies";
import { COURSES } from "@/content/structure";
import { LESSONS } from "@/content/generated";
import { AcademyIcon } from "@/components/AcademyIcon";
import { HeroSlider } from "@/components/HeroSlider";
import { LatestLessons } from "@/components/LatestLessons";
import { CountUp, Reveal, Wave } from "@/components/Motion";
import { Founders } from "@/components/Founders";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { GlowCard, IconGlint, MagnetWrap, ShinyLabel, ShinyLabelOnDark, StarLink } from "@/components/Fx";

const PUBLISHED = LESSONS.filter((l) => (l.status ?? "published") === "published");
const PUBLISHED_LESSONS = PUBLISHED.length;
/** Faqat ochiq darsi bor kurslar sanaladi (qoralama kurslar o'quvchiga ko'rinmaydi) */
const LIVE_MODULES = new Set(PUBLISHED.map((l) => l.module));
const liveCourseCount = (academyId: string) =>
  COURSES.filter((c) => c.academyId === academyId && c.modules.some((m) => LIVE_MODULES.has(m.id))).length;
const LIVE_COURSES = COURSES.filter((c) => c.modules.some((m) => LIVE_MODULES.has(m.id))).length;

/** Har bir akademiya kartochkasining "rasm" qismi uchun bezak matni */
const ACADEMY_ART: Record<string, string[]> = {
  english: ["Present Simple", "IELTS 7.0", "B2 → C1", "collocations"],
  global: ["SAT 1600", "DET 10–160", "Full-ride", "Foundation"],
  "competitive-programming": ["O(n log n)", "dp[i] = dp[i-1] + dp[i-2]", "BFS", "while lo <= hi"],
  "computer-science": ["01001110", "SELECT * FROM", "p ∧ q → r", "DNS · TCP"],
};

const FEATURES = [
  { icon: Gift, title: "100% bepul", text: "Barcha kurslar va darslar o'quvchilar uchun to'liq bepul. Majburiy obuna yo'q." },
  { icon: BookOpenCheck, title: "Tizimli darslar", text: "Akademiya → Kurs → Modul → Dars. Har bir darsda maqsad, misollar, mashqlar va test." },
  { icon: PlayCircle, title: "Video darslar", text: "YouTube video darslar platformaning o'zida — matn va testlar bilan birga." },
  { icon: Target, title: "Progress kuzatuvi", text: "Tugatilgan darslar, test natijalari va kurs bo'yicha o'sishingizni ko'ring." },
  { icon: ShieldCheck, title: "Ishonchli ma'lumot", text: "Imtihon, grant va qabul talablari rasmiy manbalar va tekshirilgan sana bilan." },
  { icon: Brain, title: "Tanqidiy fikrlash", text: "Yodlash emas — tushunish, tahlil qilish va amalda qo'llashga yo'naltirilgan." },
];

const STEPS = [
  { icon: UserPlus, title: "Ro'yxatdan o'ting", text: "Email yoki Google hisobingiz bilan bir daqiqada bepul hisob oching." },
  { icon: BookOpenCheck, title: "Darslarni o'rganing", text: "O'zbek tilidagi tizimli darslar, kod misollari va video darslar." },
  { icon: ClipboardCheck, title: "Bilimingizni tekshiring", text: "Har bir darsdan keyin test topshiring va progressingizni kuzating." },
];

const FAQ = [
  ["Platforma haqiqatan ham bepulmi?", "Ha. NeuroVortex Edu o'quvchilar uchun to'liq bepul — barcha kurslar, darslar va testlar. Majburiy obuna yoki yashirin to'lov yo'q."],
  ["Qanday ro'yxatdan o'taman?", "\"Ro'yxatdan o'tish\" tugmasini bosing va email yoki Google hisobingiz bilan hisob yarating. Email bilan ro'yxatdan o'tsangiz, pochtangizga kelgan havola orqali uni tasdiqlang."],
  ["Darslar qaysi tilda?", "Asosiy til — o'zbek tili. Texnik atamalar kerak bo'lganda inglizcha qoldirilib, o'zbekcha tushuntiriladi."],
  ["Platforma kimlar uchun?", "Boshlang'ichdan yuqori darajagacha bo'lgan barcha o'quvchilar uchun: ingliz tilini o'rganuvchilar, xorijda o'qishni rejalashtirayotganlar, dasturlash va kompyuter fanlariga qiziquvchilar."],
  ["Sertifikat beriladimi?", "Hozircha sertifikat berilmaydi. Platforma bilim olishga yo'naltirilgan: progress va test natijalaringiz shaxsiy kabinetingizda saqlanadi."],
  ["Imtihon va grant talablari qanchalik ishonchli?", "Imtihon, grant va qabul bo'yicha darslar rasmiy manbalarga tayanadi va tekshirilgan sana ko'rsatiladi. Talablar o'zgarishi mumkin, shuning uchun hujjat topshirishdan oldin har doim rasmiy saytni tekshiring."],
];

function SectionHead({ eyebrow, title, href, linkLabel = "Barchasi" }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="text-sm font-bold tracking-[0.2em] uppercase">
          <ShinyLabel>{eyebrow}</ShinyLabel>
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-bold text-emerald transition hover:border-emerald dark:border-white/15 dark:bg-transparent"
        >
          {linkLabel} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const stats = [
    { n: ACADEMIES.length, s: "", label: "Akademiya", tone: "accent" },
    { n: LIVE_COURSES, s: "", label: "Kurs", tone: "plain" },
    { n: PUBLISHED_LESSONS, s: "+", label: "Dars va test", tone: "plain" },
    { n: 100, s: "%", label: "Bepul", tone: "dark" },
  ] as const;

  return (
    <>
      <HeroSlider />

      {/* ============ STATISTIKA ============ */}
      <section id="stats" className="relative bg-light dark:bg-surface">
        <Wave className="absolute -top-10 left-0 text-light sm:-top-16 dark:text-surface" />
        <div className="container-page relative grid grid-cols-2 gap-4 pt-6 pb-20 sm:gap-6 lg:grid-cols-4">
          {stats.map((st, k) => (
            <Reveal key={st.label} delay={k * 100}>
              <div
                className={`rounded-3xl p-7 sm:p-8 ${
                  st.tone === "accent"
                    ? "bg-emerald text-[var(--on-accent)] shadow-xl shadow-emerald/25"
                    : st.tone === "dark"
                      ? "bg-black text-white shadow-xl shadow-black/20 dark:border dark:border-white/10"
                      : "nv-soft-shadow bg-white dark:bg-black"
                }`}
              >
                <p className={`text-4xl font-extrabold sm:text-5xl ${st.tone === "plain" ? "text-emerald" : ""}`}>
                  <CountUp to={st.n} suffix={st.s} />
                </p>
                <p className={`mt-2 font-semibold ${st.tone === "plain" ? "text-muted" : "opacity-80"}`}>{st.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ AKADEMIYALAR ============ */}
      <section className="bg-white py-24 dark:bg-black">
        <div className="container-page">
          <Reveal>
            <SectionHead eyebrow="Akademiyalar" title="O'quv yo'nalishlarimiz" href="/academies" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIES.map((a, k) => {
              const n = liveCourseCount(a.id);
              return (
                <Reveal key={a.id} delay={k * 100}>
                  <Link
                    href={`/academies/${a.id}`}
                    className="group nv-soft-shadow flex h-full flex-col overflow-hidden rounded-3xl bg-white transition hover:-translate-y-1 dark:bg-surface"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-black">
                      <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_100%_0%,color-mix(in_oklab,var(--accent-bright)_50%,transparent),transparent_65%)] transition duration-700 group-hover:scale-110" />
                      <div className="nv-grid absolute inset-0 opacity-70 [--grid-line:rgba(255,255,255,0.08)]" />
                      {ACADEMY_ART[a.id]?.map((t, j) => (
                        <span
                          key={t}
                          className="absolute font-mono text-[11px] font-semibold whitespace-nowrap text-[#34d399]/60"
                          style={{ top: `${14 + j * 20}%`, left: `${j % 2 ? 46 : 8}%` }}
                          aria-hidden="true"
                        >
                          {t}
                        </span>
                      ))}
                      <div className="absolute bottom-5 left-5 transition duration-500 group-hover:scale-110">
                        <IconGlint
                          interval={5 + k * 1.3}
                          background="rgba(0,0,0,0.4)"
                          borderColor="rgba(255,255,255,0.15)"
                          className="text-[#34d399] backdrop-blur"
                        >
                          <AcademyIcon name={a.icon} className="h-7 w-7" />
                        </IconGlint>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="w-fit rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-bold text-emerald">{n} ta kurs</span>
                      <h3 className="mt-3 text-xl font-extrabold group-hover:text-emerald">{a.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-muted">{a.description}</p>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-emerald">
                        Batafsil <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ YANGI DARSLAR ============ */}
      <section className="bg-light py-24 dark:bg-surface">
        <div className="container-page">
          <Reveal>
            <SectionHead eyebrow="Yangiliklar" title="Yangi darslar" href="/knowledge" />
          </Reveal>
          <LatestLessons />
        </div>
      </section>

      {/* ============ NEUROVORTEX'DA TA'LIM ============ */}
      <section className="bg-white py-24 dark:bg-black">
        <div className="container-page">
          <Reveal>
            <SectionHead eyebrow="Afzalliklar" title="NeuroVortex'da ta'lim" href="/about" linkLabel="Biz haqimizda" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, k) => (
              <Reveal key={f.title} delay={(k % 3) * 100}>
                <GlowCard className="group">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald/10 text-emerald transition group-hover:bg-emerald group-hover:text-[var(--on-accent)]">
                    <f.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QANDAY BOSHLASH ============ */}
      <section className="bg-light py-24 dark:bg-surface">
        <div className="container-page">
          <Reveal>
            <SectionHead eyebrow="3 qadam" title="Qanday boshlash kerak?" href="/register" linkLabel="Ro'yxatdan o'tish" />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, k) => (
              <Reveal key={s.title} delay={k * 120}>
                <li className="h-full">
                  <GlowCard surface="raised">
                    <span className="text-6xl font-extrabold text-emerald/20">0{k + 1}</span>
                    <s.icon className="absolute top-8 right-8 h-7 w-7 text-emerald" />
                    <h3 className="mt-3 text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted">{s.text}</p>
                  </GlowCard>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-white py-24 dark:bg-black">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-sm font-bold tracking-[0.2em] text-emerald uppercase">Savol-javob</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Ko&apos;p beriladigan savollar</h2>
            <p className="mt-5 text-muted">Javob topa olmadingizmi? Biz bilan bog&apos;laning — savolingizga albatta javob beramiz.</p>
            <Link href="/contact" className="btn-primary mt-8 !rounded-2xl !px-7 !py-4">
              Aloqa <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
          <div className="space-y-3">
            {FAQ.map(([q, a], k) => (
              <Reveal key={q} delay={k * 60}>
                <details className="group nv-soft-shadow rounded-2xl bg-white open:ring-1 open:ring-emerald/40 dark:bg-surface">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald/10 text-lg text-emerald transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-white pb-24 dark:bg-black">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-black px-8 py-16 text-center text-white sm:px-16 dark:border dark:border-white/10">
              <ParticlesBackground tone="dark" fade={false} />
              <div className="absolute -bottom-40 left-1/2 h-[380px] w-[760px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(16,185,129,0.45),transparent)]" />
              <div className="relative mx-auto max-w-3xl">
                <p className="text-sm font-bold tracking-[0.2em] uppercase">
                  <ShinyLabelOnDark>Missiyamiz</ShinyLabelOnDark>
                </p>
                <p className="mt-4 text-3xl leading-tight font-extrabold sm:text-5xl">
                  Sifatli ta&apos;limni har kimga — moddiy imkoniyatidan qat&apos;i nazar — ochiq qilish.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <MagnetWrap>
                    <StarLink href="/register" className="!px-7 !py-4 text-base font-bold">
                      Hoziroq qo&apos;shiling <ArrowRight className="h-5 w-5" />
                    </StarLink>
                  </MagnetWrap>
                  <Link href="/academies" className="btn !rounded-2xl border border-white/20 !px-7 !py-4 text-base text-white hover:bg-white/10">
                    Kurslarni ko&apos;rish
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ ASOSCHILAR ============ */}
      <Founders />
    </>
  );
}
