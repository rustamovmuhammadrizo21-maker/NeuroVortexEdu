const KEY = "nv-next";

/** Faqat saytning o'z sahifasiga yo'naltirishga ruxsat beradi */
export function safeNext(next: string | null | undefined): string | null {
  return next && /^\/(?![/\\])/.test(next) ? next : null;
}

/** Email tasdiqlanguncha qaysi darsga qaytish kerakligini shu brauzerda eslab turadi */
export function rememberNext(next: string | null) {
  const path = safeNext(next);
  try {
    if (path) localStorage.setItem(KEY, path);
    else localStorage.removeItem(KEY);
  } catch {}
}

export function takeNext(): string | null {
  try {
    const path = safeNext(localStorage.getItem(KEY));
    localStorage.removeItem(KEY);
    return path;
  } catch {
    return null;
  }
}
