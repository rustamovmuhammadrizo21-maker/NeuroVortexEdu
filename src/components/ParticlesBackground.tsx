"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

// WebGL komponenti faqat brauzerda va kerak bo'lganda yuklanadi (sahifaning birinchi yuklanishi og'irlashmaydi)
const Particles = dynamic(() => import("./reactbits/Particles"), { ssr: false });

/** Sayt palitrasi: emerald + oq (tungi rejim), emerald soyalari (kunduzgi rejim) */
const DARK_COLORS = ["#10b981", "#34d399", "#6ee7b7", "#ffffff"];
const LIGHT_COLORS = ["#047857", "#059669", "#10b981"];

/** Kamera 20 birlik masofada: ekran markazidagi tekislikda ko'rinadigan yarim balandlik ≈ 2.63 birlik */
const HALF_VIEW = 20 * Math.tan((7.5 * Math.PI) / 180);

/**
 * Blok o'lchamiga qarab sozlamalar: zarrachalar butun kenglik bo'ylab tarqaladi,
 * ko'rinadigan zarrachalar soni esa taxminan bir xil zichlikda qoladi (matn o'qilishi uchun).
 */
function fieldFor(aspect: number) {
  const spread = Math.max(4, HALF_VIEW * Math.max(aspect, 1) * 1.35);
  const visible = Math.min(1, (HALF_VIEW / spread) * ((HALF_VIEW * aspect) / spread) * 1.3);
  const target = Math.min(110, Math.max(50, 28 * aspect));
  return { spread, count: Math.min(900, Math.round(target / Math.max(visible, 0.05))) };
}

/**
 * Sarlavha va bloklar uchun particle fon (React Bits Particles asosida).
 * - tone="auto": sahifa mavzusiga moslashadi (kunduzi oq fonda to'q emerald, tunda qora fonda yorqin emerald).
 * - tone="dark": har doim qora blok uchun (masalan, bosh sahifadagi "Missiyamiz" bloki).
 * "Harakatni kamaytirish" sozlamasi, yashirin tab va ekrandan tashqaridagi holatni komponent o'zi hisobga oladi.
 */
export function ParticlesBackground({
  tone = "auto",
  fade = true,
  className = "",
}: {
  tone?: "auto" | "dark";
  /** pastga qarab asta yo'qolsin (sarlavhalar uchun) */
  fade?: boolean;
  className?: string;
}) {
  const { resolvedTheme } = useTheme();
  const box = useRef<HTMLDivElement>(null);
  // nisbat 0.25 qadam bilan yaxlitlanadi: o'lcham sal o'zgarganda zarrachalar qaytadan yaratilmaydi
  const [aspect, setAspect] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width > 0 && height > 0) setAspect(Math.round((width / height) * 4) / 4);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const light = tone === "auto" && resolvedTheme !== "dark";
  const field = aspect ? fieldFor(aspect) : null;
  const small = aspect !== null && aspect < 2;

  return (
    <div
      ref={box}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${fade ? "[mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" : ""} ${className}`}
    >
      {field && (
        <Particles
          // mavzu yoki blok shakli o'zgarganda ranglar va joylashuv qayta hisoblanadi
          key={`${light ? "l" : "d"}-${aspect}`}
          particleCount={field.count}
          particleSpread={field.spread}
          speed={0.08}
          particleColors={light ? LIGHT_COLORS : DARK_COLORS}
          lightMode={light}
          alphaParticles
          particleBaseSize={small ? 80 : 95}
          sizeRandomness={0.9}
          glow={light ? 0.35 : 0.65}
          twinkle={0.35}
          connections
          connectionDistance={small ? 70 : 90}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          hoverEffect="repel"
          hoverRadius={120}
          clickBurst={false}
          opacity={light ? 0.75 : 0.85}
          pixelRatio={Math.min(window.devicePixelRatio || 1, 1.5)}
        />
      )}
    </div>
  );
}
