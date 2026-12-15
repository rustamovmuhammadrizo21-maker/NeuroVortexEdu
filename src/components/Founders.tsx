import { ArrowUpRight, Globe } from "lucide-react";
import { FOUNDERS, type Founder } from "@/content/founders";
import { Reveal } from "./Motion";
import { ShinyLabel } from "./Fx";

/** "Asoschilar" bo'limi — bosh sahifa oxirida va "Biz haqimizda" sahifasida */
export function Founders({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "" : "bg-light py-24 dark:bg-surface"}>
      <div className={compact ? "" : "container-page"}>
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] uppercase">
              <ShinyLabel>Jamoa</ShinyLabel>
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Asoschilar</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              NeuroVortex Edu&apos;ni sifatli ta&apos;limni hamma uchun ochiq qilish maqsadida asos solgan jamoa.
            </p>
          </div>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
          {FOUNDERS.map((f, k) => (
            <Reveal key={f.name} delay={k * 120} className="h-full">
              <div className="group nv-soft-shadow relative flex h-full flex-col items-center overflow-hidden rounded-3xl bg-white p-8 text-center transition hover:-translate-y-1 dark:bg-black">
                <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(70%_100%_at_50%_0%,color-mix(in_oklab,var(--accent-bright)_30%,transparent),transparent)]" />
                <Avatar f={f} />
                <h3 className="relative mt-6 text-xl font-extrabold">
                  {f.url ? (
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 transition hover:text-emerald hover:underline"
                    >
                      {f.name}
                    </a>
                  ) : (
                    f.name
                  )}
                </h3>
                <p className="relative mt-1 text-sm font-semibold text-emerald">{f.role}</p>
                {f.url && (
                  <a
                    href={f.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} — portfolio (yangi oynada ochiladi)`}
                    className="relative mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-4 py-2 text-sm font-semibold text-emerald transition hover:bg-emerald hover:text-white"
                  >
                    <Globe className="h-4 w-4" /> Portfolio <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Avatar({ f }: { f: Founder }) {
  const ring = (
    <span className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#6ee7b7] via-[#10b981] to-[#047857] p-[3px] shadow-lg shadow-emerald/30">
      {f.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={f.photo} alt={f.name} className="h-full w-full rounded-full object-cover" />
      ) : (
        <span className="flex h-full w-full items-center justify-center rounded-full bg-black text-3xl font-extrabold tracking-wide text-[#34d399]">
          {f.initials}
        </span>
      )}
      {f.url && (
        // Avatar burchagidagi kichik belgi: bu profil bosiladigan ekanini ko'rsatadi
        <span className="absolute -right-1 -bottom-1 grid h-9 w-9 place-items-center rounded-full border-4 border-white bg-emerald text-white transition group-hover:scale-110 dark:border-black">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      )}
    </span>
  );
  if (!f.url) return <div className="relative">{ring}</div>;
  return (
    <a href={f.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="relative block">
      {ring}
    </a>
  );
}
