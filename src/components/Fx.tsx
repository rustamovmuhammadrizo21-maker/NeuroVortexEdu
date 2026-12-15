"use client";

/**
 * React Bits komponentlarining sayt dizayniga moslangan o'ramlari (emerald + qora/oq, kunduzgi va tungi rejim).
 * Har biri "harakatni kamaytirish" sozlamasini hisobga oladi.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import ShinyText from "./reactbits/ShinyText";
import SpotlightCard from "./reactbits/SpotlightCard";
import StarBorder from "./reactbits/StarBorder";
import GlareHover from "./reactbits/GlareHover";
import Magnet from "./reactbits/Magnet";

/** Server va mijozda bir xil boshlanishi uchun: birinchi chizishda tungi rejim deb olinmaydi */
function useIsDark() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && resolvedTheme === "dark";
}

/**
 * Bo'lim ustidagi kichik sarlavha ("AKADEMIYALAR", "JAMOA"...) — emerald matn ustidan yumshoq nur o'tadi.
 */
export function ShinyLabel({ children, className = "" }: { children: string; className?: string }) {
  const dark = useIsDark();
  return (
    <ShinyText
      text={children}
      className={className}
      color={dark ? "#10b981" : "#047857"}
      shineColor={dark ? "#d1fae5" : "#34d399"}
      speed={2.6}
      delay={1.6}
      shineWidth={45}
      softness={0.85}
    />
  );
}

/** Doim qora fondagi yozuvlar uchun (masalan, "Missiyamiz" bloki, yuqori qora panel) */
export function ShinyLabelOnDark({ children, className = "" }: { children: string; className?: string }) {
  return (
    <ShinyText text={children} className={className} color="#34d399" shineColor="#ecfdf5" speed={2.6} delay={1.6} shineWidth={45} softness={0.85} />
  );
}

/**
 * Kursor ortidan yumshoq emerald yorug'lik yuradigan kartochka.
 * Fon va soya saytdagi boshqa kartochkalar bilan bir xil.
 */
export function GlowCard({
  children,
  className = "",
  surface,
}: {
  children: ReactNode;
  className?: string;
  /** kartochka foni: "white" (oq/qora) yoki "light" (oq/qora-2) */
  surface?: "plain" | "raised";
}) {
  const dark = useIsDark();
  const bg = dark ? (surface === "raised" ? "#000000" : "#0b0b0b") : "#ffffff";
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
          "--spotlight-card-border": dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
          "--spotlight-card-shadow": dark
            ? "none"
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

/** Kursorga yengil tortiladigan o'ram (tugmalar uchun) */
export function MagnetWrap({ children }: { children: ReactNode }) {
  return (
    <Magnet padding={60} magnetStrength={4} maxOffset={10} wrapperClassName="inline-block" innerClassName="inline-block">
      {children}
    </Magnet>
  );
}

/**
 * Belgi (ikonka) plitkasi ustidan vaqti-vaqti bilan yaltiroq nur o'tadi.
 * `delay` bilan bir nechta belgi bir vaqtda emas, navbat bilan yaltiraydi.
 */
export function IconGlint({
  children,
  className = "",
  radius = "1rem",
  size = "3.5rem",
  background = "transparent",
  borderColor = "transparent",
  interval = 5,
}: {
  children: ReactNode;
  className?: string;
  radius?: string;
  /** GlareHover o'lchamni inline uslub bilan beradi, shuning uchun bu yerda beriladi */
  size?: string;
  background?: string;
  borderColor?: string;
  interval?: number;
}) {
  return (
    <GlareHover
      width={size}
      height={size}
      background={background}
      borderColor={borderColor}
      mode="loop"
      interval={interval}
      variant="sheen"
      glareColor="#ecfdf5"
      glareOpacity={0.55}
      glareSize={60}
      borderRadius={radius}
      rimGlint
      className={className}
    >
      {children}
    </GlareHover>
  );
}
