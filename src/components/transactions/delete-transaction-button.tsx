"use client";

import { useTransition } from "react";

interface DeleteTransactionButtonProps {
  onDelete: () => Promise<void>;
}

export function DeleteTransactionButton({
  onDelete,
}: DeleteTransactionButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    if (!confirm("Delete this transaction?")) {
      return;
    }

    startTransition(async () => {
      await onDelete();
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="inline-flex items-center rounded-full border border-rose-200/70 bg-rose-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-rose-600 transition hover:-translate-y-0.5 hover:bg-rose-100 disabled:translate-y-0 disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
