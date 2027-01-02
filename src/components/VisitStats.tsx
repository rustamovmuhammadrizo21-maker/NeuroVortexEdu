"use client";

import { Analytics } from "@vercel/analytics/next";
import { visitUrl } from "@/lib/visitUrl";

/** Cookie ishlatmaydigan tashrif statistikasi (Vercel Web Analytics) */
export function VisitStats() {
  return (
    <Analytics
      beforeSend={(e) => {
        const url = visitUrl(e.url);
        return url ? { ...e, url } : null;
      }}
    />
  );
}
