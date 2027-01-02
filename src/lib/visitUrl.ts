/**
 * Tashrif statistikasiga yuboriladigan manzil. Admin va shaxsiy sahifalar sanalmaydi,
 * so'rov qismidan faqat reklama belgilari (utm_*) qoldiriladi: kodlar yoki qidiruv matni yuborilmaydi.
 */
export function visitUrl(href: string): string | null {
  const u = new URL(href);
  if (/^\/(admin|profile|dashboard)(\/|$)/.test(u.pathname)) return null;
  for (const k of [...u.searchParams.keys()]) if (!k.startsWith("utm_")) u.searchParams.delete(k);
  u.hash = "";
  return u.toString();
}
