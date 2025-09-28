"use client";

import { useState, useTransition } from "react";

interface DeleteCategoryButtonProps {
  onDelete: () => Promise<void>;
}

export function DeleteCategoryButton({
  onDelete,
}: DeleteCategoryButtonProps) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    if (!confirm("Delete this category? You cannot undo this.")) {
      return;
    }

    setError(null);

    startTransition(async () => {
      try {
        await onDelete();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to delete");
      }
    });
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="inline-flex items-center rounded-full border border-rose-200/70 bg-rose-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-rose-600 transition hover:-translate-y-0.5 hover:bg-rose-100 disabled:translate-y-0 disabled:opacity-50"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
