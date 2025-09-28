"use client";

import { FormEvent, useState, useTransition } from "react";

interface RenameCategoryFormProps {
  initialName: string;
  onRename: (formData: FormData) => Promise<void>;
}

export function RenameCategoryForm({
  initialName,
  onRename,
}: RenameCategoryFormProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData();
    formData.set("name", name);

    setError(null);

    startTransition(async () => {
      try {
        await onRename(formData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to rename");
      }
    });
  };

  return (
    <form className="flex flex-col gap-2 sm:flex-row sm:items-center" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="h-11 flex-1 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-sm text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
      />
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200/70 bg-white/80 px-5 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 disabled:translate-y-0 disabled:opacity-60"
      >
        {isPending ? "Saving..." : "Save"}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </form>
  );
}
