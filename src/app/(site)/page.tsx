import Link from "next/link";
import { ArrowRight, BookOpenCheck, CircleHelp, Code2, ListChecks, PlayCircle } from "lucide-react";
import { ACADEMIES } from "@/content/academies";
import { COURSES } from "@/content/structure";
import { LESSONS } from "@/content/generated";
import { AcademyIcon } from "@/components/AcademyIcon";
import { HeroSlider } from "@/components/HeroSlider";
import { LatestLessons } from "@/components/LatestLessons";
import { LessonPreview, type PreviewQuestion } from "@/components/LessonPreview";
import { Reveal, Wave } from "@/components/Motion";
import { Founders } from "@/components/Founders";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { StarLink } from "@/components/Fx";

const PUBLISHED = LESSONS.filter((l) => (l.status ?? "published") === "published");
/** Faqat ochiq darsi bor kurslar sanaladi (qoralama kurslar o'quvchiga ko'rinmaydi) */
const LIVE_MODULES = new Set(PUBLISHED.map((l) => l.module));
const liveCourseCount = (academyId: string) =>
  COURSES.filter((c) => c.academyId === academyId && c.modules.some((m) => LIVE_MODULES.has(m.id))).length;
const LIVE_COURSES = COURSES.filter((c) => c.modules.some((m) => LIVE_MODULES.has(m.id))).length;

/**
 * Akademiya kartochkasidagi bezak yozuvlar — hozir ochiq turgan darslardagi haqiqiy mavzular
 * (natija yoki ball va'dasiga o'xshash yozuvlar ataylab ishlatilmaydi).
 */
const ACADEMY_ART: Record<string, string[]> = {
  english: ["Hello! My name is…", "I am · you are", "a / an", "she plays"],
  global: ["Bakalavr → Magistr", "Deadline", "Scholarship", "rasmiy sayt ✓"],
  "competitive-programming": ['print("Hello")', "a, b = map(int, …)", "if / elif / else", "a + b"],
  "computer-science": ["1 bayt = 8 bit", "CPU · RAM · SSD", "https://", "salom.py"],
};

/** Bosh sahifadagi dars namunasi: haqiqiy "A + B" darsidan kod va test savoli */
function lessonSample() {
  const l = PUBLISHED.find((x) => x.id === "cp-a-plus-b");
  if (!l) return null;
  const code = /```python\n([\s\S]*?)```/.exec(l.content)?.[1]?.trimEnd();
  const q = l.quiz?.questions.find((x) => x.type === "multiple_choice" && x.id === "q2");
  if (!code || !q || !q.options) return null;
  const course = COURSES.find((c) => c.modules.some((m) => m.id === l.module))?.title ?? "";
  return {
    href: `/lessons/${l.id}`,
    course,
    title: l.title,
    minutes: l.minutes,
    code,
    question: { prompt: q.prompt, options: q.options, correctIndex: q.correctIndex ?? 0, explanation: q.explanation ?? "" } as PreviewQuestion,
  };
}

const LESSON_PARTS = [
  { icon: BookOpenCheck, title: "Sodda tushuntirish", text: "Har bir mavzu hayotiy o'xshatishdan boshlanadi, keyin qoida." },
  { icon: Code2, title: "Ishlaydigan misollar", text: "Kodni nusxalab, brauzerda darhol ishga tushirish mumkin." },
  { icon: ListChecks, title: "Mashqlar va test", text: "Dars oxirida mashqlar va 5 savollik test — javob izohi bilan." },
  { icon: PlayCircle, title: "Video (bor joyida)", text: "Video dars sahifaning o'zida ochiladi, saytdan chiqmaysiz." },
];

const STEPS = [
  { title: "Ro'yxatdan o'ting", text: "Email yoki Google hisobi bilan — bir daqiqada." },
  { title: "Birinchi darsni oching", text: "Dasturlashda — \"Hello, World!\", ingliz tilida — alifbo." },
  { title: "Testni topshiring", text: "Natija va tugatilgan darslar kabinetingizda saqlanadi." },
];

const FAQ = [
  ["Platforma haqiqatan ham bepulmi?", "Ha. NeuroVortex Edu o'quvchilar uchun to'liq bepul — barcha kurslar, darslar va testlar. Majburiy obuna yoki yashirin to'lov yo'q."],
  ["Qanday ro'yxatdan o'taman?", "\"Ro'yxatdan o'tish\" tugmasini bosing va email yoki Google hisobingiz bilan hisob yarating. Email bilan ro'yxatdan o'tsangiz, pochtangizga kelgan havola orqali uni tasdiqlang."],
  ["Darslar qaysi tilda?", "Asosiy til — o'zbek tili. Texnik atamalar kerak bo'lganda inglizcha qoldirilib, o'zbekcha tushuntiriladi."],
  ["Hech narsa bilmasam ham boshlay olamanmi?", "Ha. Hozirgi barcha darslar boshlang'ich darajada va noldan tushuntiriladi. Qiyinroq mavzular bosqichma-bosqich qo'shib boriladi."],
  ["Sertifikat beriladimi?", "Hozircha sertifikat berilmaydi. Platforma bilim olishga yo'naltirilgan: progress va test natijalaringiz shaxsiy kabinetingizda saqlanadi."],
  ["Imtihon va grant talablari qanchalik ishonchli?", "Darslarda aniq ball, muddat yoki talab yozilmaydi — ular har bir universitetda farq qiladi va o'zgarib turadi. Biz rasmiy saytdan qanday tekshirishni o'rgatamiz."],
];

export default function HomePage() {
  const sample = lessonSample();

  return (
    <>
      <HeroSlider />

      {/* ============ AKADEMIYALAR ============ */}
      <section id="academies" className="relative bg-light pt-10 pb-24 dark:bg-surface">
        <Wave className="absolute -top-10 left-0 text-light sm:-top-16 dark:text-surface" />
        <div className="container-page relative">
          <Reveal>
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Nimani o&apos;rganmoqchisiz?</h2>
                <p className="mt-3 max-w-2xl text-muted">
                  {ACADEMIES.length} ta yo&apos;nalish, {LIVE_COURSES} ta kurs va {PUBLISHED.length} ta dars — hammasi boshlang&apos;ich
                  darajadan, o&apos;zbek tilida va bepul.
                </p>
              </div>
              <Link href="/academies" className="inline-flex items-center gap-1.5 font-bold text-emerald hover:underline">
                Barcha akademiyalar <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIES.map((a, k) => {
              const n = liveCourseCount(a.id);
              return (
                <Reveal key={a.id} delay={k * 80}>
                  <Link
                    href={`/academies/${a.id}`}
                    className="group nv-soft-shadow flex h-full flex-col overflow-hidden rounded-3xl bg-white transition hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-black">
                      <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_100%_0%,color-mix(in_oklab,var(--accent-bright)_45%,transparent),transparent_65%)] transition duration-700 group-hover:scale-110" />
                      {ACADEMY_ART[a.id]?.map((t, j) => (
                        <span
                          key={t}
                          className="absolute font-mono text-[11px] font-semibold whitespace-nowrap text-[#34d399]/70"
                          style={{ top: `${12 + j * 19}%`, left: `${j % 2 ? 44 : 7}%` }}
                          aria-hidden="true"
                        >
                          {t}
                        </span>
                      ))}
                      <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-black/50 text-[#34d399] backdrop-blur">
                        <AcademyIcon name={a.icon} className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-extrabold group-hover:text-emerald">{a.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-muted">{a.description}</p>
                      <p className="mt-5 flex items-center justify-between text-sm font-bold">
                        <span className="text-muted">{n} ta kurs</span>
                        <span className="inline-flex items-center gap-1 text-emerald">
                          Kirish <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </span>
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ DARS ICHIDAN KO'RINISH ============ */}
      {sample && (
        <section className="bg-white py-24 dark:bg-black">
          <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Dars qanday tuzilgan?</h2>
              <p className="mt-4 max-w-xl text-muted">
                O&apos;ngdagi namuna — haqiqiy darsdan olingan kod va test savoli. Javobni tanlab ko&apos;ring.
              </p>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {LESSON_PARTS.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald" aria-hidden="true" />
                    <span>
                      <span className="block font-bold">{p.title}</span>
                      <span className="mt-1 block text-sm text-muted">{p.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <LessonPreview {...sample} />
            </Reveal>
          </div>
        </section>
      )}

      {/* ============ YANGI DARSLAR ============ */}
      <section className="bg-light py-24 dark:bg-surface">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Yangi qo&apos;shilgan darslar</h2>
              <Link href="/knowledge" className="inline-flex items-center gap-1.5 font-bold text-emerald hover:underline">
                Barcha darslar <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <LatestLessons />
        </div>
      </section>

      {/* ============ QANDAY BOSHLASH ============ */}
      <section className="bg-white py-20 dark:bg-black">
        <div className="container-page">
          <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">Boshlash uchun 3 qadam</h2>
          <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            <span aria-hidden="true" className="absolute top-5 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-emerald/40 to-transparent md:block" />
            {STEPS.map((s, k) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald font-extrabold text-[var(--on-accent)] ring-8 ring-white dark:ring-black">
                  {k + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{s.title}</h3>
                <p className="mx-auto mt-1 max-w-xs text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link href="/register" className="btn-emerald !rounded-2xl !px-7 !py-3.5">
              Bepul ro&apos;yxatdan o&apos;tish <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-light py-24 dark:bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <CircleHelp className="h-9 w-9 text-emerald" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Ko&apos;p beriladigan savollar</h2>
            <p className="mt-5 text-muted">
              Javob topa olmadingizmi?{" "}
              <Link href="/contact" className="font-bold text-emerald hover:underline">
                Bizga yozing
              </Link>{" "}
              — savolingizga albatta javob beramiz.
            </p>
          </Reveal>
          <div className="space-y-3">
            {FAQ.map(([q, a], k) => (
              <Reveal key={q} delay={k * 50}>
                <details className="group nv-soft-shadow rounded-2xl bg-white open:ring-1 open:ring-emerald/40">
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

      {/* ============ MISSIYA ============ */}
      <section className="bg-white py-24 dark:bg-black">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-black px-8 py-16 text-center text-white sm:px-16 dark:border dark:border-white/10">
              <ParticlesBackground tone="dark" fade={false} />
              <div className="absolute -bottom-40 left-1/2 h-[380px] w-[760px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(16,185,129,0.45),transparent)]" />
              <div className="relative mx-auto max-w-3xl">
                <p className="text-sm font-semibold text-[#34d399]">Bizning maqsad</p>
                <p className="mt-4 text-3xl leading-tight font-extrabold text-balance sm:text-5xl">
                  Sifatli ta&apos;limni har kimga — moddiy imkoniyatidan qat&apos;i nazar — ochiq qilish.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <StarLink href="/register" className="!px-7 !py-4 text-base">
                    Hoziroq qo&apos;shiling <ArrowRight className="h-5 w-5" />
                  </StarLink>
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
