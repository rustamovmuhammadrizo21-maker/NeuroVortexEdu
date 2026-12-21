import Link from "next/link";

import { LogoMark } from "./LogoMark";

export { LogoMark };

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={compact ? "NeuroVortex EDU, bosh sahifa" : undefined}>
      <LogoMark />
      {!compact && (
        <span className="font-display text-[19px] leading-none font-bold tracking-tight">
          Neuro<span className="nv-sheen">Vortex</span>
          <span className="ml-1.5 rounded-md border border-emerald/40 px-1 py-0.5 align-middle text-[10px] font-bold tracking-widest text-emerald">
            EDU
          </span>
        </span>
      )}
    </Link>
  );
}
