"use client";

import { useFormState, useFormStatus } from "react-dom";

import { createCategory, type CategoryFormState } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center rounded-full bg-indigo-600 px-6 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Adding..." : "Add category"}
    </button>
  );
}

export function CreateCategoryForm() {
  const [state, formAction] = useFormState<CategoryFormState, FormData>(
    createCategory,
    undefined,
  );

  return (
    <form
      className="flex flex-col gap-4 rounded-2xl border border-white/70 bg-white/85 p-4 shadow-sm sm:flex-row sm:items-end"
      action={formAction}
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <label
          className="text-xs font-semibold uppercase tracking-wide text-slate-500"
          htmlFor="name"
        >
          Category name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="e.g. Side hustle"
          className="h-12 w-full rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
        />
      </div>
      <SubmitButton />
      <div className="space-y-2 text-sm">
        {state?.error ? (
          <div className="rounded-xl border border-rose-200/70 bg-rose-50/80 px-4 py-2 text-rose-600">
            {state.error}
          </div>
        ) : null}
        {state?.success ? (
          <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/80 px-4 py-2 text-emerald-600">
            {state.success}
          </div>
        ) : null}
      </div>
    </form>
  );
}
