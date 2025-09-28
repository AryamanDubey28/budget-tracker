"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
}

interface MobileNavProps {
  items: NavItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <div className="flex gap-2 overflow-x-auto text-sm text-slate-600">
      {items.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
              isActive
                ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                : "border-slate-200/70 bg-white/80"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
