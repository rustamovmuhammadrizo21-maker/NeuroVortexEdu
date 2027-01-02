import Link from "next/link";

/** Ro'yxatdan o'tish formasi va rozilik oynasida bir xil matn */
export function ConsentText() {
  return (
    <span>
      <Link href="/privacy" className="font-semibold text-electric underline" target="_blank">Maxfiylik siyosati</Link> va{" "}
      <Link href="/terms" className="font-semibold text-electric underline" target="_blank">Foydalanish shartlari</Link> bilan tanishdim va roziman. 18 yoshga
      to&apos;lmagan bo&apos;lsam, ota-onam yoki vasiyim ham rozi.
    </span>
  );
}
