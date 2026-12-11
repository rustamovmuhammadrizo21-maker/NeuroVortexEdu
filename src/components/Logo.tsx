import Link from "next/link";

/** Original NeuroVortex belgisi: spiral bo'ylab bog'langan neyron tugunlari */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nv-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3989E8" />
          <stop offset="100%" stopColor="#26A67A" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill="#101827" />
      <path
        d="M24 9c8.3 0 15 6.7 15 15 0 6.4-5.2 11.6-11.6 11.6-5 0-9-4-9-9 0-3.8 3.1-6.9 6.9-6.9 2.9 0 5.2 2.3 5.2 5.2"
        fill="none"
        stroke="url(#nv-g)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M24 9 13 15.5M13 15.5 10.5 27M10.5 27 18.4 26.6M13 15.5l5.4 11.1" stroke="#8795A8" strokeWidth="1.4" opacity=".7" />
      <circle cx="24" cy="9" r="2.6" fill="#3989E8" />
      <circle cx="13" cy="15.5" r="2.3" fill="#3989E8" />
      <circle cx="10.5" cy="27" r="2.3" fill="#26A67A" />
      <circle cx="18.4" cy="26.6" r="2.6" fill="#26A67A" />
      <circle cx="29.5" cy="24.9" r="2.6" fill="#fff" />
      <circle cx="39" cy="24" r="2.3" fill="#3989E8" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="NeuroVortex Edu bosh sahifa">
      <LogoMark />
      {!compact && (
        <span className="font-display text-lg leading-none font-extrabold tracking-tight">
          Neuro<span className="text-electric">Vortex</span>
          <span className="ml-1 text-xs font-bold text-emerald">EDU</span>
        </span>
      )}
    </Link>
  );
}
