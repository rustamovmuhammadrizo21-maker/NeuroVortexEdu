import { AlertTriangle, Inbox, Loader2, Settings } from "lucide-react";
import Link from "next/link";
import { ParticlesBackground } from "@/components/ParticlesBackground";

export function Loading({ label = "Yuklanmoqda..." }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center gap-2 py-16 text-sm text-muted" role="status">
      <Loader2 className="h-5 w-5 animate-spin text-electric" /> {label}
    </div>
  );
}

export function Empty({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-14 text-center">
      <Inbox className="h-10 w-10 text-muted" />
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="max-w-md text-sm text-muted">{text}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="flex-1">
        <p className="font-semibold">Xatolik yuz berdi</p>
        <p className="mt-0.5 break-words">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-ghost !py-1.5">
          Qayta urinish
        </button>
      )}
    </div>
  );
}

export function NotConfigured() {
  return (
    <div className="card mx-auto my-10 max-w-xl p-8 text-center">
      <Settings className="mx-auto h-10 w-10 text-electric" />
      <h2 className="mt-3 text-xl font-bold">Firebase hali ulanmagan</h2>
      <p className="mt-2 text-sm text-muted">
        Platforma ishlashi uchun <code>.env.local</code> faylida <code>NEXT_PUBLIC_FIREBASE_*</code> qiymatlarini to&apos;ldiring.
        Batafsil yo&apos;riqnoma: <code>docs/SETUP.md</code>.
      </p>
      <Link href="/" className="btn-ghost mt-5">
        Bosh sahifaga
      </Link>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="nv-hero-bg relative overflow-hidden bg-light dark:bg-surface">
      <ParticlesBackground />
      <div className="container-page relative pt-12 pb-14 sm:pt-16 sm:pb-20">
        {eyebrow && (
          <p className="text-sm font-semibold text-emerald">{eyebrow}</p>
        )}
        <h1 className={`${eyebrow ? "mt-3" : ""} max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl`}>{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>}
        {children}
      </div>
    </section>
  );
}
