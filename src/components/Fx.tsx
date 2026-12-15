"use client";

/**
 * React Bits komponentlarining sayt dizayniga moslangan o'ramlari (emerald + qora/oq, kunduzgi va tungi rejim).
 * Ataylab kam: kartochkadagi kursor yorug'ligi va bitta asosiy tugma. Ortiqcha effekt saytni shablonga o'xshatadi.
 * Har biri "harakatni kamaytirish" sozlamasini hisobga oladi.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import SpotlightCard from "./reactbits/SpotlightCard";
import StarBorder from "./reactbits/StarBorder";

/** Server va mijozda bir xil boshlanishi uchun: birinchi chizishda tungi rejim deb olinmaydi */
function useIsDark() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && resolvedTheme === "dark";
}

/**
 * Kursor ortidan yumshoq emerald yorug'lik yuradigan kartochka.
 * Fon va soya saytdagi boshqa kartochkalar bilan bir xil.
 */
export function GlowCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const dark = useIsDark();
  const bg = dark ? "#141414" : "#ffffff";
  return (
    <SpotlightCard
      theme={dark ? "dark" : "light"}
      spotlightColor={dark ? "#10b981" : "#10b981"}
      intensity={dark ? 0.16 : 0.12}
      spotlightSize={260}
      borderGlow={0.8}
      proximity={90}
      className={`h-full ${className}`}
      style={
        {
          "--spotlight-card-surface": bg,
          "--spotlight-card-border": dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)",
          "--spotlight-card-shadow": dark
            ? "inset 0 1px 0 rgba(255,255,255,0.05), 0 16px 40px -20px rgba(0,0,0,0.9)"
            : "0 10px 30px -12px rgba(0,0,0,0.12), 0 2px 6px -2px rgba(0,0,0,0.05)",
        } as CSSProperties
      }
    >
      {children}
    </SpotlightCard>
  );
}

/**
 * Chetidan yulduzcha aylanib yuradigan asosiy tugma (eng muhim harakat uchun, sahifada bitta).
 */
export function StarLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <StarBorder
      as={Link}
      href={href}
      style={{ fontWeight: 700 }}
      color="#ecfdf5"
      trailColor="#34d399"
      backgroundColor="#10b981"
      textColor="#000000"
      borderColor="rgba(255,255,255,0.25)"
      radius={16}
      duration={4.5}
      glow={0.8}
      sparkle
      theme="dark"
      className={className}
    >
      {children}
    </StarBorder>
  );
}

