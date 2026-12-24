"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { LayoutDashboard, LogOut, Menu, Moon, Shield, Sun, User, X } from "lucide-react";
import { Logo } from "./Logo";
import { ScrollProgress } from "./Motion";
import { useAuth } from "./AuthProvider";

const LINKS = [
  { href: "/academies", label: "Akademiyalar" },
  { href: "/knowledge", label: "Bilimlar bazasi" },
  { href: "/videos", label: "Video darslar" },
  { href: "/resources", label: "Resurslar" },
  { href: "/about", label: "Biz haqimizda" },
  { href: "/contact", label: "Aloqa" },
];

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-navy dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
      aria-label={dark ? "Yorug' rejim" : "Tungi rejim"}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, logout, loading } = useAuth();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="glass sticky top-0 z-40 border-x-0 border-t-0 border-b border-neutral-200/70 shadow-[0_6px_24px_-18px_rgba(0,0,0,0.25)] dark:border-white/10">
      <ScrollProgress />
      <nav className="container-page flex h-20 items-center justify-between gap-4" aria-label="Asosiy menyu">
        <Logo />
        <div className="hidden items-center gap-0.5 xl:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-xl px-3 py-2 text-[15px] font-semibold whitespace-nowrap transition ${
                active(l.href)
                  ? "bg-electric/10 text-electric"
                  : "text-slate-600 hover:bg-slate-100 hover:text-navy dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {!loading && !user && (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login" className="btn-ghost !rounded-2xl !px-5 !py-3 whitespace-nowrap">
                Kirish
              </Link>
              <Link href="/register" className="btn-primary !rounded-2xl !px-5 !py-3 whitespace-nowrap">
                Ro&apos;yxatdan o&apos;tish
              </Link>
            </div>
          )}
          {user && (
            <div className="hidden items-center gap-1 sm:flex">
              {role === "admin" || role === "contributor" ? (
                <Link href="/admin" className="btn-ghost !py-2" title="Boshqaruv paneli">
                  <Shield className="h-4 w-4" /> Panel
                </Link>
              ) : null}
              <Link href="/dashboard" className="btn-primary !rounded-2xl !px-5 !py-3">
                <LayoutDashboard className="h-4 w-4" /> Kabinet
              </Link>
              <Link href="/profile" className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" aria-label="Profil">
                <User className="h-5 w-5" />
              </Link>
              <button
                onClick={async () => {
                  await logout();
                  router.push("/");
                }}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
                aria-label="Chiqish"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}
          <button
            className="rounded-xl p-2 xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 xl:hidden dark:border-white/10 dark:bg-black">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2.5 font-medium hover:bg-slate-100 dark:hover:bg-white/5">
              {l.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
            {user ? (
              <>
                <Link href="/dashboard" className="btn-primary">
                  Kabinet
                </Link>
                {role === "admin" || role === "contributor" ? (
                  <Link href="/admin" className="btn-ghost">
                    Panel
                  </Link>
                ) : (
                  <Link href="/profile" className="btn-ghost">
                    Profil
                  </Link>
                )}
                <button
                  className="btn-ghost col-span-2"
                  onClick={async () => {
                    await logout();
                    router.push("/");
                  }}
                >
                  Chiqish
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-ghost">
                  Kirish
                </Link>
                <Link href="/register" className="btn-primary">
                  Ro&apos;yxatdan o&apos;tish
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
