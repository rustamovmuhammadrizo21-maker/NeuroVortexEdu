import Link from "next/link";
import { Lock } from "lucide-react";

/** Tizimga kirmagan foydalanuvchi uchun: ro'yxatdan o'tish yoki kirishni taklif qiladi */
export function LoginRequired({ next, title = "Davom etish uchun ro'yxatdan o'ting", text, as: H = "h2" }: { next: string; title?: string; text?: string; as?: "h1" | "h2" }) {
  const q = `?next=${encodeURIComponent(next)}`;
  return (
    <section className="card p-6 text-center sm:p-10">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald/10 text-emerald">
        <Lock className="h-6 w-6" aria-hidden="true" />
      </span>
      <H className="mt-4 text-xl font-bold sm:text-2xl">{title}</H>
      <p className="mx-auto mt-2 max-w-md text-muted">
        {text ?? "Darslar, testlar va videolar bepul, faqat hisob kerak. Ro'yxatdan o'tish bir daqiqa oladi, Google orqali ham bo'ladi."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={`/register${q}`} className="btn-primary">
          Bepul ro&apos;yxatdan o&apos;tish
        </Link>
        <Link href={`/login${q}`} className="btn-ghost">
          Hisobim bor, kirish
        </Link>
      </div>
    </section>
  );
}
