"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="inline-flex h-10 items-center gap-1 rounded-full bg-slate-900/80 px-4 text-xs font-semibold uppercase tracking-wide text-white shadow-sm transition hover:bg-slate-900"
    >
      Log out
    </button>
  );
}
