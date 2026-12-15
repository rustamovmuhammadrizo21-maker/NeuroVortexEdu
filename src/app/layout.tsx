import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://neuro-vortex-edu.vercel.app";
const DESCRIPTION =
  "Dasturlash (Python), ingliz tili, kompyuter fanlari va xorijda o'qish — o'zbek tilida, noldan va bepul. Sodda darslar, misollar va testlar.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "NeuroVortex Edu — o'zbek tilidagi bepul ta'lim platformasi", template: "%s · NeuroVortex Edu" },
  description: DESCRIPTION,
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", siteName: "NeuroVortex Edu", locale: "uz_UZ", description: DESCRIPTION },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className="min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
