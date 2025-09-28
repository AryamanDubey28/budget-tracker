import Link from "next/link";
import type { Metadata } from "next";

import { TransactionForm } from "@/components/forms/transaction-form";
import { getAllCategoriesForUser } from "@/lib/categories";
import { getServerAuthSession } from "@/lib/auth";

import { createTransaction } from "../transactions/actions";

export const metadata: Metadata = {
  title: "Add Transaction",
};

export default async function AddTransactionPage() {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const categories = await getAllCategoriesForUser(session.user.id);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/80">
            Quick capture
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Add transaction
          </h1>
          <p className="text-sm text-slate-500">
            Record new income or expenses and keep your momentum going.
          </p>
        </div>
        <Link
          href="/transactions"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600"
        >
          ← Back to transactions
        </Link>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_100px_-60px_rgba(99,102,241,0.35)]">
        <TransactionForm
          categories={categories.map((category) => ({
            id: category.id,
            name: category.name,
          }))}
          action={createTransaction}
          submitLabel="Save transaction"
          redirectTo="/transactions"
        />
      </div>
    </div>
  );
}
