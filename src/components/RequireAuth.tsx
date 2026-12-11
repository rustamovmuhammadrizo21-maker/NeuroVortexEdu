"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { Loading, NotConfigured } from "./ui/States";
import type { Role } from "@/lib/types";

/** Himoyalangan sahifalar uchun. Haqiqiy himoya Security Rules va server API'da — bu faqat UI darajasi. */
export function RequireAuth({ roles, children }: { roles?: Role[]; children: React.ReactNode }) {
  const { user, role, loading, configured } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (configured && !loading && !user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [configured, loading, user, router, pathname]);

  if (!configured) return <NotConfigured />;
  if (loading || !user) return <Loading />;
  if (roles && (!role || !roles.includes(role))) {
    return (
      <div className="card mx-auto my-16 max-w-md p-8 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-red-500" />
        <h1 className="mt-3 text-xl font-bold">Ruxsat yo&apos;q</h1>
        <p className="mt-2 text-sm text-muted">Bu sahifa faqat administratorlar uchun.</p>
        {!user.emailVerified && <p className="mt-2 text-sm text-muted">Agar siz asoschi bo&apos;lsangiz, avval emailingizni tasdiqlang.</p>}
        <Link href="/dashboard" className="btn-primary mt-5">Kabinetga</Link>
      </div>
    );
  }
  return <>{children}</>;
}
