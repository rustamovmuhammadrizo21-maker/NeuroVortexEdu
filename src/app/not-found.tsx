import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <LogoMark className="h-14 w-14" />
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="text-muted">Sahifa topilmadi yoki hali nashr etilmagan.</p>
      <Link href="/" className="btn-primary">Bosh sahifaga qaytish</Link>
    </div>
  );
}
