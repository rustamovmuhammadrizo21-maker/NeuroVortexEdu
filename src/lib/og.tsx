import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Ulashish rasmi o'lchami (Telegram, Facebook, X uchun standart) */
export const OG_SIZE = { width: 1200, height: 630 };

let logo: string | null = null;
function logoDataUrl() {
  if (!logo) {
    const svg = readFileSync(join(process.cwd(), "public", "icon.svg"));
    logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  }
  return logo;
}

/**
 * Sayt uslubidagi ulashish rasmi: qora fon, emerald nur, logo, sarlavha va qisqa izoh.
 * Bosh sahifa va har bir dars uchun alohida chiziladi.
 */
export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const long = title.length > 60;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#000",
          backgroundImage: "radial-gradient(circle at 100% 0%, rgba(16,185,129,0.45), rgba(0,0,0,0) 55%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoDataUrl()} width={72} height={72} style={{ borderRadius: 18 }} />
          <div style={{ display: "flex", fontSize: 36, fontWeight: 800 }}>
            Neuro<span style={{ color: "#34d399" }}>Vortex</span>
            <span style={{ marginLeft: 14, fontSize: 18, color: "#34d399", border: "2px solid #34d399", borderRadius: 8, padding: "2px 8px", alignSelf: "center" }}>
              EDU
            </span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#34d399", fontWeight: 700 }}>{eyebrow}</div>
          <div style={{ marginTop: 16, fontSize: long ? 58 : 70, fontWeight: 800, lineHeight: 1.08, maxWidth: 1000 }}>{title}</div>
          {subtitle && <div style={{ marginTop: 22, fontSize: 28, color: "rgba(255,255,255,0.72)", maxWidth: 980 }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,0.6)" }}>
          <span>O&apos;zbek tilida · noldan · bepul</span>
          <span>neuro-vortex-edu.vercel.app</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
