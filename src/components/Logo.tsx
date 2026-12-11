import Link from "next/link";

/**
 * NeuroVortex belgisi v2: emerald girdob (vortex) — markazga buralib boruvchi
 * yoy va uning ustidagi neyron tugunlari. Qora tag ikkala rejimda ham brendni bir xil saqlaydi.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nv2-g" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6EE7B7" />
          <stop offset=".55" stopColor="#10B981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill="#000" />
      <rect x="1.5" y="1.5" width="45" height="45" rx="12.5" fill="none" stroke="#10B981" strokeOpacity=".35" />
      {/* girdob: tashqaridan markazga buraluvchi yoy */}
      <path
        d="M24 8.5a15.5 15.5 0 1 1-15.2 18.6M24 14.5a9.5 9.5 0 1 1-9.3 11.4M24 20.5a3.5 3.5 0 1 1-3.4 4.2"
        fill="none"
        stroke="url(#nv2-g)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* neyron tugunlari */}
      <circle cx="24" cy="8.5" r="2.6" fill="#6EE7B7" />
      <circle cx="8.8" cy="27.1" r="2.3" fill="#10B981" />
      <circle cx="14.7" cy="25.9" r="2" fill="#10B981" />
      <circle cx="24" cy="24" r="2.2" fill="#fff" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="NeuroVortex Edu bosh sahifa">
      <LogoMark />
      {!compact && (
        <span className="font-display text-[19px] leading-none font-bold tracking-tight">
          Neuro<span className="text-emerald">Vortex</span>
          <span className="ml-1.5 rounded-md border border-emerald/40 px-1 py-0.5 align-middle text-[10px] font-bold tracking-widest text-emerald">
            EDU
          </span>
        </span>
      )}
    </Link>
  );
}
