import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACADEMIES } from "@/content/academies";
import { COURSES } from "@/content/structure";
import { LESSONS } from "@/content/generated";
import { HomeHero, type StartLesson } from "@/components/HomeHero";
import { LessonCatalog, type CatalogAcademy } from "@/components/LessonCatalog";
import { LessonPreview, type PreviewQuestion } from "@/components/LessonPreview";
import { Reveal } from "@/components/Motion";
import { Founders } from "@/components/Founders";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { StarLink } from "@/components/Fx";

const PUBLISHED = LESSONS.filter((l) => (l.status ?? "published") === "published");
/** Faqat ochiq darsi bor kurslar sanaladi (qoralama kurslar o'quvchiga ko'rinmaydi) */
const LIVE_MODULES = new Set(PUBLISHED.map((l) => l.module));
const LIVE_COURSES = COURSES.filter((c) => c.modules.some((m) => LIVE_MODULES.has(m.id))).length;

/** Tablar tartibi va qisqa nomlari (o'quvchiga tushunarli) */
const TAB_ORDER: Record<string, string> = {
  "competitive-programming": "Dasturlash",
  english: "Ingliz tili",
  "computer-science": "Kompyuter fanlari",
  global: "Xorijda o'qish",
};

/** Repozitoriydagi nashr etilgan darslardan katalog: akademiya → kurs → darslar (tartib bilan) */
const CATALOG: CatalogAcademy[] = Object.keys(TAB_ORDER)
  .map((id): CatalogAcademy | null => {
    const a = ACADEMIES.find((x) => x.id === id);
    if (!a) return null;
    const courses = COURSES.filter((c) => c.academyId === id)
      .map((c) => {
        const lessons = c.modules
          .flatMap((m, mi) => PUBLISHED.filter((l) => l.module === m.id).map((l) => ({ l, key: mi * 1000 + l.order })))
          .sort((x, y) => x.key - y.key)
          .map(({ l }) => ({ id: l.id, title: l.title, minutes: l.minutes }));
        return { id: c.id, title: c.title, lessons };
      })
      .filter((c) => c.lessons.length > 0);
    return { id, title: a.title, short: TAB_ORDER[id], icon: a.icon, courses };
  })
  .filter((a): a is CatalogAcademy => a !== null && a.courses.length > 0);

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

/** Bosh blok uchun: har bir yo'nalishning birinchi darsi */
const STARTS: StartLesson[] = CATALOG.flatMap((a) => {
  const first = a.courses[0]?.lessons[0];
  return first ? [{ area: a.short, ...first }] : [];
});

const LESSON_STEPS = [
  "Mavzu avval kundalik hayotdagi o'xshatish bilan tushuntiriladi, qoida keyin keladi.",
  "Kod misollarini nusxalab, o'zingiz ishga tushirib ko'rasiz.",
  "Oxirida 5–6 savollik test bor. Xato qilsangiz, nega xato ekani yozilgan.",
  "Ko'p darslarda video ham bor, u shu sahifaning o'zida ochiladi.",
];

const FAQ = [
  ["Platforma haqiqatan ham bepulmi?", "Ha. NeuroVortex Edu o'quvchilar uchun to'liq bepul: barcha kurslar, darslar va testlar. Majburiy obuna yoki yashirin to'lov yo'q."],
  ["Qanday ro'yxatdan o'taman?", "\"Ro'yxatdan o'tish\" tugmasini bosing va email yoki Google hisobingiz bilan hisob yarating. Email bilan ro'yxatdan o'tsangiz, pochtangizga kelgan havola orqali uni tasdiqlang."],
  ["Darslar qaysi tilda?", "Asosiy til o'zbek tili. Texnik atamalar kerak bo'lganda inglizcha qoldirilib, o'zbekcha tushuntiriladi."],
  ["Hech narsa bilmasam ham boshlay olamanmi?", "Ha. Hozirgi barcha darslar boshlang'ich darajada va noldan tushuntiriladi. Qiyinroq mavzular bosqichma-bosqich qo'shib boriladi."],
  ["Sertifikat beriladimi?", "Hozircha sertifikat berilmaydi. Platforma bilim olishga yo'naltirilgan: progress va test natijalaringiz shaxsiy kabinetingizda saqlanadi."],
  ["Imtihon va grant talablari qanchalik ishonchli?", "Darslarda aniq ball, muddat yoki talab yozilmaydi, chunki ular har bir universitetda farq qiladi va o'zgarib turadi. Biz rasmiy saytdan qanday tekshirishni o'rgatamiz."],
];

export default function HomePage() {
  const sample = lessonSample();

  return (
    <>
      <HomeHero starts={STARTS} lessonCount={PUBLISHED.length} />

      {/* ============ DARSLAR KATALOGI ============ */}
      <section id="academies" className="relative scroll-mt-20 bg-light py-20 dark:bg-surface">
        <div className="container-page relative">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Darslar</h2>
              <p className="mt-2 text-muted">
                {LIVE_COURSES} ta kurs, {PUBLISHED.length} ta dars. Hammasi boshlang&apos;ich daraja, tartib bilan o&apos;qiladi.
              </p>
            </div>
            <Link href="/knowledge" className="inline-flex items-center gap-1.5 font-bold text-emerald hover:underline">
              Darslardan qidirish <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8">
            <LessonCatalog academies={CATALOG} />
          </div>
        </div>
      </section>

      {/* ============ DARS ICHIDAN KO'RINISH ============ */}
      {sample && (
        <section className="bg-white py-24 dark:bg-black">
          <div className="container-page grid grid-cols-1 items-center gap-12 *:min-w-0 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Dars qanday tuzilgan?</h2>
              <p className="mt-4 max-w-xl text-muted">
                Namunadagi kod va savol &quot;A + B&quot; darsidan olingan. Javobni tanlab ko&apos;ring.
              </p>
              <ol className="mt-8 max-w-xl list-decimal space-y-3 pl-5 marker:font-bold marker:text-emerald">
                {LESSON_STEPS.map((t) => (
                  <li key={t} className="pl-1">
                    {t}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={120}>
              <LessonPreview {...sample} />
            </Reveal>
          </div>
        </section>
      )}

      {/* ============ BIZ KIMMIZ ============ */}
      <section className="bg-light py-24 dark:bg-surface">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-black px-8 py-12 text-white sm:px-10">
              <ParticlesBackground tone="dark" fade={false} />
              <div className="relative">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Biz kimmiz</h2>
                <p className="mt-4 text-lg text-white/80">
                  Biz ikki o&apos;quvchimiz. Sifatli ta&apos;lim moddiy imkoniyatga bog&apos;liq bo&apos;lmasligi kerak deb hisoblaymiz va
                  o&apos;zimiz o&apos;rganayotgan narsalarni o&apos;zbek tilida, sodda qilib yozib boryapmiz.
                </p>
                <p className="mt-3 text-white/60">Platforma bepul va reklamasiz.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <StarLink href="/register" className="!px-6 !py-3.5 text-base">
                    Bepul ro&apos;yxatdan o&apos;tish <ArrowRight className="h-5 w-5" />
                  </StarLink>
                  <Link href="/about" className="btn !rounded-2xl border border-white/20 !px-6 !py-3.5 text-base text-white hover:bg-white/10">
                    Batafsil
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
          <Founders compact headless />
        </div>
      </section>

      {/* ============ SAVOLLAR (ixcham) ============ */}
      <section className="bg-white py-16 dark:bg-black">
        <div className="container-page max-w-3xl">
          <h2 className="text-xl font-extrabold">Ko&apos;p so&apos;raladigan savollar</h2>
          <div className="mt-4 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold hover:text-emerald [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="text-xl leading-none text-emerald transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            Boshqa savol bormi?{" "}
            <Link href="/contact" className="font-bold text-emerald hover:underline">
              Bizga yozing
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
