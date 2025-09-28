"use client";

import { useFormState, useFormStatus } from "react-dom";

import { updateProfile, type ProfileFormState } from "./actions";

interface ProfileFormProps {
  name: string | null;
  email: string | null;
  monthlyIncome: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center rounded-full bg-indigo-600 px-8 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving..." : "Save changes"}
    </button>
  );
}

export function ProfileForm({ name, email, monthlyIncome }: ProfileFormProps) {
  const [state, formAction] = useFormState<ProfileFormState, FormData>(
    updateProfile,
    undefined,
  );

  return (
    <form
      className="mt-6 flex max-w-xl flex-col gap-6"
      action={formAction}
    >
      <div className="flex flex-col gap-1.5">
        <label
          className="text-xs font-semibold uppercase tracking-wide text-slate-500"
          htmlFor="name"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={name ?? ""}
          required
          className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          className="text-xs font-semibold uppercase tracking-wide text-slate-500"
          htmlFor="email"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={email ?? ""}
          disabled
          className="h-12 rounded-xl border border-slate-200/70 bg-slate-100/80 px-4 text-base text-slate-400"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          className="text-xs font-semibold uppercase tracking-wide text-slate-500"
          htmlFor="monthlyIncome"
        >
          Monthly income
        </label>
        <input
          id="monthlyIncome"
          name="monthlyIncome"
          type="number"
          step="0.01"
          min="0"
          defaultValue={monthlyIncome}
          className="h-12 rounded-xl border border-slate-200/70 bg-white/90 px-4 text-base text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
        />
        <p className="text-xs text-slate-400">
          Used as a baseline when calculating spending versus income.
        </p>
      </div>
      {state?.error ? (
        <div className="rounded-2xl border border-rose-200/70 bg-rose-50/80 px-4 py-3 text-sm font-medium text-rose-600">
          {state.error}
        </div>
      ) : null}
      {state?.success ? (
        <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-600">
          {state.success}
        </div>
      ) : null}
      <SubmitButton />
    </form>
  );
}
