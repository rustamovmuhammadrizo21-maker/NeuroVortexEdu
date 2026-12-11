import Link from "next/link";
import { ArrowRight, BookOpenCheck, Brain, ClipboardCheck, Gift, PlayCircle, ShieldCheck, Sparkles, Target, UserPlus } from "lucide-react";
import { ACADEMIES } from "@/content/academies";
import { COURSES } from "@/content/structure";
import { AcademyIcon } from "@/components/AcademyIcon";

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

const STATS = [
  { value: "4", label: "akademiya" },
  { value: `${COURSES.length}+`, label: "kurs" },
  { value: "O'zbek", label: "tilida" },
  { value: "0 so'm", label: "har doim" },
];

export default function HomePage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-white/10">
        <div className="nv-grid pointer-events-none absolute inset-0" />
        <div className="nv-glow pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 opacity-70" />
        <div className="container-page relative flex flex-col items-center py-24 text-center sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/5 px-3.5 py-1.5 text-xs font-semibold text-emerald">
            <Sparkles className="h-3.5 w-3.5" /> Learn Without Limits · 100% bepul
          </span>
          <h1 className="mt-7 max-w-4xl text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Think Deeper.
            <br />
            <span className="nv-gradient-text">Learn Smarter.</span>
            <br />
            Go Further.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-muted">
            Ingliz tili, xorijda ta&apos;lim, dasturlash va kompyuter fanlarini o&apos;zbek tilida — tizimli, amaliy va mutlaqo bepul
            o&apos;rganing.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="btn-primary !px-7 !py-3.5 text-base">
              Bepul boshlash <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/academies" className="btn-ghost !px-7 !py-3.5 text-base">
              Akademiyalarni ko&apos;rish
            </Link>
          </div>

          <dl className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-4 dark:border-white/10 dark:bg-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white px-4 py-5 dark:bg-black">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-emerald">{s.value}</dd>
                <dd className="mt-0.5 text-xs tracking-wider text-muted uppercase">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= AKADEMIYALAR ================= */}
      <section className="container-page py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-emerald uppercase">To&apos;rtta akademiya</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Bitta ekotizim — to&apos;rt yo&apos;nalish</h2>
          <p className="mt-4 text-muted">Til, global imkoniyatlar, algoritmlar va kompyuter fanlari — bir-biri bilan bog&apos;langan.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {ACADEMIES.map((a) => {
            const courses = COURSES.filter((c) => c.academyId === a.id);
            return (
              <Link
                key={a.id}
                href={`/academies/${a.id}`}
                className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-7 transition hover:border-emerald/60 hover:shadow-[0_0_0_1px_var(--accent),0_20px_60px_-30px_var(--accent-bright)] dark:border-white/10 dark:bg-surface"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald/25 bg-emerald/10 text-emerald">
                    <AcademyIcon name={a.icon} />
                  </div>
                  <span className="text-xs font-semibold text-muted">{courses.length} ta kurs</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted">{a.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {courses.slice(0, 3).map((c) => (
                    <li key={c.id} className="rounded-full border border-neutral-200 px-3 py-1 text-xs dark:border-white/10">
                      {c.title}
                    </li>
                  ))}
                  {courses.length > 3 && (
                    <li className="rounded-full px-1 py-1 text-xs text-muted">+{courses.length - 3}</li>
                  )}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-emerald">
                  Kirish <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= QANDAY ISHLAYDI ================= */}
      <section className="border-y border-neutral-200 bg-white py-24 dark:border-white/10 dark:bg-surface">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">Qanday ishlaydi?</h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-neutral-200 bg-white p-7 dark:border-white/10 dark:bg-black">
                <span className="font-display text-5xl font-bold text-emerald/25">0{i + 1}</span>
                <s.icon className="absolute top-7 right-7 h-6 w-6 text-emerald" />
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= AFZALLIKLAR ================= */}
      <section className="container-page py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">Nega NeuroVortex Edu?</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-white/10 dark:bg-white/10">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white p-8 dark:bg-black">
              <f.icon className="h-7 w-7 text-emerald" />
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MISSIYA / CTA ================= */}
      <section className="container-page pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-emerald/30 bg-white p-10 text-center sm:p-16 dark:bg-surface">
          <div className="nv-glow pointer-events-none absolute -bottom-40 left-1/2 h-[400px] w-[700px] -translate-x-1/2 opacity-60" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-semibold tracking-widest text-emerald uppercase">Missiyamiz</p>
            <p className="mt-4 text-2xl leading-snug font-bold sm:text-4xl">
              Sifatli ta&apos;limni har kimga — moddiy imkoniyatidan qat&apos;i nazar — ochiq qilish.
            </p>
            <p className="mt-5 text-muted">
              Tizimli bilim, amaliy tajriba va intellektual rivojlanish uchun imkoniyatlar yaratamiz, toki o&apos;quvchilarimiz global
              miqyosda raqobatbardosh bo&apos;lsin.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="btn-primary !px-7 !py-3.5">
                Hoziroq qo&apos;shiling <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="btn-ghost !px-7 !py-3.5">
                Biz haqimizda
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
