export type InApp = { app: string; android: boolean };

/**
 * Instagram, Telegram kabi ilovalarning ichki brauzerini aniqlaydi.
 * Google bunday brauzerlarda hisobga kirishni bloklaydi (disallowed_useragent), shuning uchun boshqa yo'l ko'rsatiladi.
 */
export function detectInApp(ua: string): InApp | null {
  const android = /Android/i.test(ua);
  const known: [RegExp, string][] = [
    [/Instagram/i, "Instagram"],
    [/FBAN|FBAV|FB_IAB/i, "Facebook"],
    [/Telegram/i, "Telegram"],
    [/TikTok|musical_ly|Bytedance/i, "TikTok"],
  ];
  const app = known.find(([re]) => re.test(ua))?.[1];
  if (app) return { app, android };
  if (android && /; wv\)/.test(ua)) return { app: "bu ilova", android };
  return null;
}

/** Android'da sahifani odatiy brauzerda ochadigan havola */
export function androidBrowserUrl(href: string): string {
  const u = new URL(href);
  return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=${u.protocol.replace(":", "")};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end`;
}
