import { FOUNDERS } from "@/content/founders";
import { Reveal } from "./Motion";

/** "Asoschilar" bo'limi — bosh sahifa oxirida va "Biz haqimizda" sahifasida */
export function Founders({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "" : "bg-light py-24 dark:bg-surface"}>
      <div className={compact ? "" : "container-page"}>
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-emerald uppercase">Jamoa</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Asoschilar</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              NeuroVortex Edu&apos;ni sifatli ta&apos;limni hamma uchun ochiq qilish maqsadida asos solgan jamoa.
            </p>
          </div>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
          {FOUNDERS.map((f, k) => (
            <Reveal key={f.name} delay={k * 120}>
              <div className="group nv-soft-shadow relative overflow-hidden rounded-3xl bg-white p-8 text-center transition hover:-translate-y-1 dark:bg-black">
                <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(70%_100%_at_50%_0%,color-mix(in_oklab,var(--accent-bright)_30%,transparent),transparent)]" />
                <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#6ee7b7] via-[#10b981] to-[#047857] p-[3px] shadow-lg shadow-emerald/30">
                  {f.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.photo} alt={f.name} className="h-full w-full rounded-full object-cover" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center rounded-full bg-black text-3xl font-extrabold tracking-wide text-[#34d399]">
                      {f.initials}
                    </span>
                  )}
                </div>
                <h3 className="relative mt-6 text-xl font-extrabold">{f.name}</h3>
                <p className="relative mt-1 text-sm font-semibold text-emerald">{f.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
