"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
}

interface MainNavProps {
  items: NavItem[];
}

export function MainNav({ items }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav className="hidden gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 md:flex">
      {items.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full border px-4 py-2 transition ${
              isActive
                ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                : "border-transparent text-slate-500 hover:border-indigo-100 hover:bg-white/70 hover:text-indigo-600"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
