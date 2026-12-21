import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ParticlesBackground } from "./ParticlesBackground";

export type StartLesson = { area: string; id: string; title: string; minutes: number };

/** Bosh sahifa: bitta aniq sarlavha va har bir yo'nalishning birinchi darsi */
export function HomeHero({ starts, lessonCount }: { starts: StartLesson[]; lessonCount: number }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-black text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(60%_70%_at_100%_0%,rgba(16,185,129,0.26),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(16,185,129,0.18),transparent_70%)]" />
      <ParticlesBackground tone="dark" fade={false} className="-z-10" />

      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <div>
          <p className="text-sm font-semibold text-[#34d399]">Bepul ta&apos;lim platformasi</p>
          <h1 className="mt-4 text-[2.1rem] leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Dasturlash, ingliz tili va xorijda o&apos;qish. Noldan, o&apos;zbek tilida.
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/75 sm:text-lg">
            Hozir {lessonCount} ta dars bor. Har birida oddiy tushuntirish, misollar va oxirida qisqa test. Pul to&apos;lash shart emas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="btn !rounded-2xl bg-[#10b981] !px-6 !py-3.5 text-base text-black hover:bg-[#34d399]"
            >
              Ro&apos;yxatdan o&apos;tish <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="#academies"
              className="btn !rounded-2xl border border-white/25 !px-6 !py-3.5 text-base text-white hover:bg-white/10"
            >
              Darslarni ko&apos;rish
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d0d0d]/85 p-5 backdrop-blur sm:p-6">
          <p className="text-sm font-bold text-white/90">Qayerdan boshlasam bo&apos;ladi?</p>
          <p className="mt-1 text-sm text-white/55">Har bir yo&apos;nalishning birinchi darsi:</p>
          <ul className="mt-4 divide-y divide-white/10">
            {starts.map((s) => (
              <li key={s.id}>
                <Link href={`/lessons/${s.id}`} className="group flex items-center gap-4 py-3.5">
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#34d399]">{s.area}</span>
                    <span className="mt-0.5 block font-semibold text-white group-hover:text-[#34d399]">{s.title}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-white/50">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {s.minutes} daq
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
