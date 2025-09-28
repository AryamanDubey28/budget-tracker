"use client";

import { useFormState, useFormStatus } from "react-dom";

import { setBudget, type BudgetFormState } from "./actions";

interface BudgetFormProps {
  categories: Array<{ id: string; name: string }>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center rounded-full bg-indigo-600 px-8 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving..." : "Save budget"}
    </button>
  );
}

export function BudgetForm({ categories }: BudgetFormProps) {
  const [state, formAction] = useFormState<BudgetFormState, FormData>(
    setBudget,
    undefined,
  );

  return (
    <form className="grid gap-4 md:grid-cols-[2fr_1fr_auto]" action={formAction}>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="categoryId">
          Category
        </label>
        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue=""
          className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
        >
          <option value="" disabled hidden>
            Select category
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="amount">
          Monthly budget
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          step="0.01"
          min="0"
          required
          placeholder="0.00"
          className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
        />
      </div>
      <div className="flex items-end">
        <SubmitButton />
      </div>
      {state?.error ? (
        <div className="rounded-2xl border border-rose-200/70 bg-rose-50/80 px-4 py-3 text-sm font-medium text-rose-600 md:col-span-3">
          {state.error}
        </div>
      ) : null}
      {state?.success ? (
        <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-600 md:col-span-3">
          {state.success}
        </div>
      ) : null}
    </form>
  );
}
