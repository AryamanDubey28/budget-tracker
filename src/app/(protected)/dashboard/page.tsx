import Link from "next/link";

import { SummaryCard } from "@/components/dashboard/summary-card";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { getServerAuthSession } from "@/lib/auth";
import { fetchBudgetOverview, fetchDashboardData } from "@/lib/finance";
import { prisma } from "@/lib/prisma";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default async function DashboardPage() {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const [dashboard, budgets, user, recentTransactions] = await Promise.all([
    fetchDashboardData(session.user.id),
    fetchBudgetOverview(session.user.id),
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        name: true,
        monthlyIncome: true,
      },
    }),
    prisma.transaction.findMany({
      where: { userId: session.user.id },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { date: "desc" },
      take: 5,
    }),
  ]);

  const totalBudget = budgets.reduce((sum, budget) => sum + budget.amount, 0);
  const totalBudgetSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/90">
            Monthly overview
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Welcome back{user?.name ? `, ${user.name}` : ""}
          </h1>
          <p className="text-sm text-slate-500">
            A calm snapshot of your income, spend, and goals this month.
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
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Income this month"
          value={currencyFormatter.format(dashboard.incomeTotal)}
          accent="green"
        />
        <SummaryCard
          title="Expenses this month"
          value={currencyFormatter.format(dashboard.expenseTotal)}
          accent="red"
        />
        <SummaryCard
          title="Net savings"
          value={currencyFormatter.format(dashboard.net)}
          accent={dashboard.net >= 0 ? "green" : "red"}
          description={
            user?.monthlyIncome
              ? `Baseline income: ${currencyFormatter.format(Number(user.monthlyIncome))}`
              : undefined
          }
        />
        <SummaryCard
          title="Budget coverage"
          value={
            totalBudget > 0
              ? `${Math.min(100, Math.round((totalBudgetSpent / totalBudget) * 100))}%`
              : "—"
          }
          description={
            totalBudget > 0
              ? `${currencyFormatter.format(totalBudgetSpent)} of ${currencyFormatter.format(totalBudget)} spent`
              : "Set a budget to start tracking category goals"
          }
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-white/60 bg-white/85 p-6 shadow-[0_30px_80px_-60px_rgba(88,28,135,0.35)]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Spending by category
            </h2>
            <Link
              href="/transactions"
              className="text-sm font-semibold text-indigo-600 underline-offset-4 transition hover:text-indigo-500 hover:underline"
            >
              View all
            </Link>
          </div>
          <SpendingChart data={dashboard.spendingByCategory} />
        </div>
        <div className="rounded-3xl border border-white/60 bg-white/85 p-6 shadow-[0_30px_80px_-60px_rgba(59,130,246,0.35)]">
          <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {recentTransactions.length === 0 ? (
              <li className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-4 text-center text-slate-400">
                No transactions yet this month.
              </li>
            ) : (
              recentTransactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {transaction.description ?? transaction.category?.name ?? "Transaction"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {transaction.date.toLocaleDateString()} · {transaction.category?.name ?? "Uncategorized"}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      transaction.type === "INCOME"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-rose-50 text-rose-600"
                    }`}
                  >
                    {transaction.type === "INCOME" ? "+" : "-"}
                    {currencyFormatter.format(Number(transaction.amount))}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-[0_30px_90px_-60px_rgba(99,102,241,0.35)]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Budget snapshot</h2>
          <Link
            href="/budgets"
            className="text-sm font-semibold text-indigo-600 underline-offset-4 transition hover:text-indigo-500 hover:underline"
          >
            Manage budgets
          </Link>
        </div>
        {budgets.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white/70 p-6 text-center text-sm text-slate-500">
            You haven&apos;t created any budgets yet. Set one up to keep your
            spending on track.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {budgets.map((budget) => {
              const percentage =
                budget.amount > 0
                  ? Math.min(100, Math.round((budget.spent / budget.amount) * 100))
                  : 0;
              return (
                <li
                  key={budget.id}
                  className="space-y-2 rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-medium text-slate-900">{budget.categoryName}</p>
                    <p className="text-xs text-slate-500">
                      {currencyFormatter.format(budget.spent)} of {currencyFormatter.format(budget.amount)}
                    </p>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
