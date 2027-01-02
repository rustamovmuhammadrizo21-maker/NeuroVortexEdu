"use client";

import { useState } from "react";
import { ExternalLink, Link2 } from "lucide-react";
import { androidBrowserUrl, type InApp } from "@/lib/inAppBrowser";

/** Ilova ichidagi brauzerda Google tugmasi o'rniga: nima uchun yo'qligi va brauzerda ochish yo'li */
export function InAppNotice({ inApp }: { inApp: InApp }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-xl border border-black/10 bg-emerald/5 p-4 text-sm dark:border-white/10">
      <p className="font-semibold">Siz saytni {inApp.app === "bu ilova" ? "ilova" : inApp.app} ichida ochdingiz</p>
      <p className="mt-1 text-muted">
        Pastda email bilan shu yerning o&apos;zida ro&apos;yxatdan o&apos;tishingiz mumkin. Google bilan kirish uchun saytni oddiy brauzerda oching
        {inApp.android ? "." : ": yuqoridagi uch nuqtani (⋯) bosib, brauzerda ochishni tanlang."}
      </p>
      {inApp.android ? (
        <button type="button" onClick={() => window.location.assign(androidBrowserUrl(window.location.href))} className="btn-ghost mt-3 w-full">
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> Brauzerda ochish
        </button>
      ) : (
        <button type="button" onClick={copy} className="btn-ghost mt-3 w-full">
          <Link2 className="h-4 w-4" aria-hidden="true" /> <span aria-live="polite">{copied ? "Nusxalandi, Safari'ga joylang" : "Havolani nusxalash"}</span>
        </button>
      )}
    </div>
  );
}
