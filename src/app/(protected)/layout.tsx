import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { MainNav } from "@/components/navigation/main-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { SignOutButton } from "@/components/sign-out-button";
import { getServerAuthSession } from "@/lib/auth";

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Transactions", href: "/transactions" },
  { name: "Budgets", href: "/budgets" },
  { name: "Categories", href: "/categories" },
  { name: "Profile", href: "/profile" },
];

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getServerAuthSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_55%)]" />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white shadow-sm">
                SB
              </span>
              Smart Budget
            </Link>
            <span className="hidden text-xs text-slate-500 md:inline">
              A calm place for your money goals.
            </span>
          </div>
          <MainNav items={navigation} />
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="hidden rounded-full border border-slate-200/60 bg-white/80 px-3 py-1 text-xs font-medium text-slate-500 md:inline">
              {session.user?.name ? `Hi, ${session.user.name}` : session.user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
        <div className="border-t border-white/40 bg-white/70 px-4 py-2 backdrop-blur-xl md:hidden">
          <MobileNav items={navigation} />
        </div>
      </header>
      <main className="relative mx-auto flex w-full max-w-6xl flex-1 px-4 pb-16 pt-10">
        <div className="w-full rounded-3xl border border-white/60 bg-white/80 p-6 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
