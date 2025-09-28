import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { TransactionForm } from "@/components/forms/transaction-form";
import { getAllCategoriesForUser } from "@/lib/categories";
import { getServerAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { type TransactionFormState, updateTransaction } from "../../actions";

type EditPageProps = {
  params: {
    transactionId: string;
  };
};

export const metadata: Metadata = {
  title: "Edit Transaction",
};

async function updateTransactionAction(
  transactionId: string,
  _state: TransactionFormState,
  formData: FormData,
) {
  "use server";

  return updateTransaction(transactionId, formData);
}

export default async function EditTransactionPage({
  params,
}: EditPageProps) {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const transaction = await prisma.transaction.findFirst({
    where: {
      id: params.transactionId,
      userId: session.user.id,
    },
    include: {
      category: true,
    },
  });

  if (!transaction) {
    notFound();
  }

  const categories = await getAllCategoriesForUser(session.user.id);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/80">
            Refine
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Edit transaction
          </h1>
          <p className="text-sm text-slate-500">
            Make adjustments and the totals will update automatically.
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
          action={updateTransactionAction.bind(null, params.transactionId)}
          initialValues={{
            amount: Number(transaction.amount),
            date: transaction.date.toISOString().slice(0, 10),
            description: transaction.description,
            categoryId: transaction.categoryId,
            type: transaction.type,
          }}
          submitLabel="Update transaction"
          redirectTo="/transactions"
        />
      </div>
    </div>
  );
}
