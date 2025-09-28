"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";

import type { TransactionFormState } from "@/app/(protected)/transactions/actions";

export type TransactionFormValues = {
  amount?: number;
  date?: string;
  description?: string | null;
  categoryId?: string;
  type?: "INCOME" | "EXPENSE";
};

interface TransactionFormProps {
  categories: Array<{ id: string; name: string }>;
  action: (
    state: TransactionFormState,
    formData: FormData,
  ) => Promise<TransactionFormState>;
  initialValues?: TransactionFormValues;
  submitLabel?: string;
  redirectTo?: string;
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving..." : label}
    </button>
  );
}

export function TransactionForm({
  categories,
  action,
  initialValues,
  submitLabel = "Save transaction",
  redirectTo,
}: TransactionFormProps) {
  const router = useRouter();
  const [state, formAction] = useFormState<TransactionFormState, FormData>(
    action,
    undefined,
  );

  useEffect(() => {
    if (state?.success && redirectTo) {
      router.push(redirectTo);
      router.refresh();
    }
  }, [state?.success, redirectTo, router]);

  return (
    <form className="flex flex-col gap-4" action={formAction}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="amount">
            Amount
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            min="0"
            required
            defaultValue={initialValues?.amount?.toString() ?? ""}
            placeholder="0.00"
            className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={
              initialValues?.date ?? new Date().toISOString().slice(0, 10)
            }
            className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="description">
          Description
        </label>
        <input
          id="description"
          name="description"
          type="text"
          placeholder="e.g. Grocery run"
          defaultValue={initialValues?.description ?? ""}
          className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="categoryId">
            Category
          </label>
          <select
            id="categoryId"
            name="categoryId"
            required
            defaultValue={initialValues?.categoryId ?? ""}
            className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
          >
            <option value="" disabled>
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
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="type">
            Type
          </label>
          <select
            id="type"
            name="type"
            defaultValue={initialValues?.type ?? "EXPENSE"}
            className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>
        </div>
      </div>
      {state?.error ? (
        <div className="rounded-2xl border border-rose-200/60 bg-rose-50/80 px-4 py-3 text-sm font-medium text-rose-600">
          {state.error}
        </div>
      ) : null}
      {state?.success && !redirectTo ? (
        <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-600">
          {state.success}
        </div>
      ) : null}
      <div className="flex justify-end">
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  );
}
