"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  ClipboardList,
  FileText,
  GraduationCap,
  History,
  Home,
  Layers,
  LayoutDashboard,
  Library,
  Megaphone,
  Menu,
  PlaySquare,
  Settings,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/Navbar";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";

const NAV = [
  { href: "/admin", label: "Umumiy ko'rinish", icon: LayoutDashboard, admin: true },
  { href: "/admin/academies", label: "Akademiyalar", icon: GraduationCap, admin: true },
  { href: "/admin/courses", label: "Kurslar", icon: BookOpen, admin: true },
  { href: "/admin/modules", label: "Modullar", icon: Layers, admin: true },
  { href: "/admin/lessons", label: "Darslar", icon: FileText, admin: false },
  { href: "/admin/videos", label: "Video boshqaruvi", icon: PlaySquare, admin: true },
  { href: "/admin/quizzes", label: "Testlar", icon: ClipboardList, admin: true },
  { href: "/admin/resources", label: "Resurslar", icon: Library, admin: true },
  { href: "/admin/students", label: "O'quvchilar", icon: Users, admin: true },
  { href: "/admin/announcements", label: "E'lonlar", icon: Megaphone, admin: true },
  { href: "/admin/users", label: "Foydalanuvchilar", icon: UserCog, admin: true },
  { href: "/admin/audit", label: "Audit log", icon: History, admin: true },
  { href: "/admin/settings", label: "Sozlamalar", icon: Settings, admin: true },
];

function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, profile, user } = useAuth();
  const [open, setOpen] = useState(false);
  const items = NAV.filter((n) => role === "admin" || !n.admin);
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav className="space-y-0.5 p-3" aria-label="Admin menyu">
      {items.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          onClick={() => setOpen(false)}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
            isActive(n.href) ? "bg-electric text-[var(--on-accent)] shadow-md shadow-electric/25" : "text-neutral-600 hover:bg-neutral-100 hover:text-black dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-white"
          }`}
        >
          <n.icon className="h-4.5 w-4.5" /> {n.label}
        </Link>
      ))}
      <Link href="/" className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-neutral-100 dark:hover:bg-white/5">
        <Home className="h-4.5 w-4.5" /> Saytga qaytish
      </Link>
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-neutral-200 bg-white lg:block dark:border-white/10 dark:bg-black">
        <div className="border-b border-neutral-200 p-5 dark:border-white/10">
          <Logo />
        </div>
        {nav}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="relative h-full w-72 overflow-y-auto bg-white dark:bg-black">
            <div className="flex items-center justify-between border-b border-neutral-200 p-5 dark:border-white/10">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Yopish"><X className="h-5 w-5" /></button>
            </div>
            {nav}
          </aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass sticky top-0 z-30 flex h-16 items-center justify-between border-x-0 border-t-0 px-4 sm:px-6">
          <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Menyu"><Menu className="h-5 w-5" /></button>
          <p className="hidden text-sm font-semibold text-muted sm:block">
            {role === "admin" ? "Boshqaruv paneli" : "Muallif paneli"}
          </p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="text-right text-xs">
              <p className="font-semibold">{profile?.displayName ?? user?.email}</p>
              <p className="text-muted">{profile?.isFounder ? "Asoschi · Admin" : role === "admin" ? "Admin" : "Muallif"}</p>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={["admin", "contributor"]}>
      <Shell>{children}</Shell>
    </RequireAuth>
  );
}
