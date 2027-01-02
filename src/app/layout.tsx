import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { VisitStats } from "@/components/VisitStats";

import { CONTACT } from "@/content/contact";
import { SITE_URL } from "@/lib/site";
const DESCRIPTION =
  "Dasturlash (Python), ingliz tili, kompyuter fanlari va xorijda o'qish. O'zbek tilida, noldan. Sodda darslar, misollar va testlar.";

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NeuroVortex Edu",
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    sameAs: [CONTACT.instagram.url],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NeuroVortex Edu",
    alternateName: "NeuroVortexEdu",
    url: SITE_URL,
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "NeuroVortex Edu · O'zbek tilidagi ta'lim platformasi", template: "%s · NeuroVortex Edu" },
  description: DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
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
        <script
          type="application/ld+json"
          // Google uchun: sayt nomi va logotipi (qidiruv natijalarida ko'rsatiladi)
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <Providers>{children}</Providers>
        <VisitStats />
      </body>
    </html>
  );
}
