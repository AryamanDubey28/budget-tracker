"use client";

import { useTransition } from "react";

interface RemoveBudgetButtonProps {
  onRemove: () => Promise<void>;
}

export function RemoveBudgetButton({ onRemove }: RemoveBudgetButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    if (!confirm("Remove this budget?")) {
      return;
    }

    startTransition(async () => {
      await onRemove();
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="rounded-full border border-slate-200/70 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-200 hover:text-rose-500 disabled:translate-y-0 disabled:opacity-50"
    >
      {isPending ? "Removing..." : "Remove"}
    </button>
  );
}
