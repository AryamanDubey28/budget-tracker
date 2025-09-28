import Link from "next/link";

import { DeleteTransactionButton } from "@/components/transactions/delete-transaction-button";
import { getServerAuthSession } from "@/lib/auth";
import { fetchAllTransactions } from "@/lib/finance";

import { deleteTransaction } from "./actions";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

async function deleteTransactionAction(transactionId: string) {
  "use server";

  await deleteTransaction(transactionId);
}

export default async function TransactionsPage() {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const transactions = await fetchAllTransactions(session.user.id);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/80">
            History
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Transactions
          </h1>
          <p className="text-sm text-slate-500">
            Review, edit, and celebrate every move your money makes.
          </p>
        </div>
        <Link
          href="/add-transaction"
          className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-500"
        >
          <span className="text-xl leading-none">＋</span>
          Add transaction
        </Link>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/85 p-6 shadow-[0_30px_100px_-60px_rgba(59,130,246,0.35)]">
        <div className="overflow-hidden rounded-2xl border border-white/70 bg-white/90">
          <table className="min-w-full divide-y divide-slate-200/70 text-sm">
            <thead className="bg-slate-50/80 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3 text-right">Amount</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 bg-white/95">
              {transactions.length === 0 ? (
                <tr>
                  <td className="px-5 py-10 text-center text-sm text-slate-500" colSpan={6}>
                    <span className="rounded-full border border-dashed border-slate-300 px-4 py-2 text-xs uppercase tracking-wider">
                      No transactions yet. Add your first one to get started.
                    </span>
                  </td>
                </tr>
              ) : (
                transactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="transition hover:bg-indigo-50/40"
                  >
                    <td className="px-5 py-4 text-slate-700">
                      {transaction.date.toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {transaction.description ?? "—"}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {transaction.category?.name ?? "Uncategorized"}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          transaction.type === "INCOME"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-rose-50 text-rose-600"
                        }`}
                      >
                        {transaction.type === "INCOME" ? "Income" : "Expense"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-base font-semibold text-slate-900">
                      {transaction.type === "INCOME" ? "+" : "-"}
                      {currencyFormatter.format(transaction.amount)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/transactions/${transaction.id}/edit`}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600"
                        >
                          Edit
                        </Link>
                        <DeleteTransactionButton
                          onDelete={deleteTransactionAction.bind(null, transaction.id)}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
