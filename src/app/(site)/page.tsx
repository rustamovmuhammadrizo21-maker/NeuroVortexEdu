import Link from "next/link";
import { ArrowRight, BookOpenCheck, Brain, Gift, PlayCircle, ShieldCheck, Target } from "lucide-react";
import { ACADEMIES } from "@/content/academies";
import { AcademyIcon } from "@/components/AcademyIcon";

const FEATURES = [
  { icon: Gift, title: "100% bepul", text: "Barcha kurslar va darslar o'quvchilar uchun to'liq bepul. Majburiy obuna yo'q." },
  { icon: BookOpenCheck, title: "Tizimli darslar", text: "Akademiya → Kurs → Modul → Dars. Har bir darsda maqsad, misollar, mashqlar va test." },
  { icon: PlayCircle, title: "Video darslar", text: "YouTube video darslar platformaning o'zida — matn va testlar bilan birga." },
  { icon: Target, title: "Progress kuzatuvi", text: "Tugatilgan darslar, test natijalari va kurs bo'yicha o'sishingizni ko'ring." },
  { icon: ShieldCheck, title: "Ishonchli ma'lumot", text: "Imtihon, grant va qabul talablari rasmiy manbalar va tekshirilgan sana bilan." },
  { icon: Brain, title: "Tanqidiy fikrlash", text: "Yodlash emas — tushunish, tahlil qilish va amalda qo'llashga yo'naltirilgan." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(57,137,232,.45),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(38,166,122,.3),transparent_50%)]" />
        <svg className="pointer-events-none absolute -right-24 -bottom-24 h-[520px] w-[520px] opacity-[.12]" viewBox="0 0 200 200" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, i) => (
            <circle key={i} cx="100" cy="100" r={20 + i * 12} fill="none" stroke="#3989E8" strokeWidth="1" strokeDasharray="4 6" />
          ))}
        </svg>
        <div className="container-page relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <div>
            <span className="badge border border-emerald/40 bg-emerald/15 text-emerald">Learn Without Limits</span>
            <h1 className="mt-5 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Think Deeper.
              <br />
              <span className="bg-gradient-to-r from-electric to-emerald bg-clip-text text-transparent">Learn Smarter.</span>
              <br />
              Go Further.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              NeuroVortex Edu — ingliz tili, xorijda ta&apos;lim, dasturlash va kompyuter fanlarini o&apos;zbek tilida, tizimli va
              mutlaqo bepul o&apos;rganish platformasi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn-primary !px-6 !py-3 text-base">
                Bepul boshlash <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/academies" className="btn !border !border-white/20 !px-6 !py-3 text-base text-white hover:bg-white/10">
                Akademiyalarni ko&apos;rish
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {ACADEMIES.map((a) => (
              <Link
                key={a.id}
                href={`/academies/${a.id}`}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${a.color}26`, color: a.color }}>
                  <AcademyIcon name={a.icon} />
                </div>
                <p className="mt-3 text-sm leading-snug font-bold">{a.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Akademiyalar */}
      <section className="container-page py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wider text-electric uppercase">To&apos;rtta akademiya</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Bitta ekotizim — to&apos;rt yo&apos;nalish</h2>
          <p className="mt-3 text-muted">Har bir akademiya mustaqil, lekin bir-biri bilan bog&apos;langan: til, global imkoniyatlar, algoritmlar va kompyuter fanlari.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ACADEMIES.map((a) => (
            <Link key={a.id} href={`/academies/${a.id}`} className="card group p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: `${a.color}1f`, color: a.color }}>
                  <AcademyIcon name={a.icon} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{a.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{a.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">
                    Kurslarni ko&apos;rish <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Afzalliklar */}
      <section className="bg-white py-20 dark:bg-surface/40">
        <div className="container-page">
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Nega NeuroVortex Edu?</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-6">
                <f.icon className="h-8 w-8 text-electric" />
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Missiya */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-surface p-10 text-white sm:p-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(38,166,122,.35),transparent_45%)]" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold tracking-wider text-emerald uppercase">Missiyamiz</p>
            <p className="mt-3 text-2xl leading-snug font-bold sm:text-3xl">
              Sifatli ta&apos;limni har kimga — moddiy imkoniyatidan qat&apos;i nazar — ochiq qilish.
            </p>
            <p className="mt-4 text-slate-300">
              Tizimli bilim, amaliy tajriba va intellektual rivojlanish uchun imkoniyatlar yaratamiz, toki o&apos;quvchilarimiz
              global miqyosda raqobatbardosh bo&apos;lsin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn-emerald !px-6 !py-3">
                Hoziroq qo&apos;shiling
              </Link>
              <Link href="/about" className="btn !border !border-white/20 !px-6 !py-3 text-white hover:bg-white/10">
                Biz haqimizda
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
