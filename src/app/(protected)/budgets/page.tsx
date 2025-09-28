import { BudgetForm } from "./budget-form";
import { RemoveBudgetButton } from "@/components/budgets/remove-budget-button";
import { getServerAuthSession } from "@/lib/auth";
import { getAllCategoriesForUser } from "@/lib/categories";
import { fetchBudgetOverview } from "@/lib/finance";
import { prisma } from "@/lib/prisma";

import { removeBudget } from "./actions";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function getProgressWidth(spent: number, amount: number) {
  if (amount <= 0) {
    return "0%";
  }
  const percentage = Math.min(100, Math.round((spent / amount) * 100));
  return `${percentage}%`;
}

async function removeBudgetAction(categoryId: string) {
  "use server";

  await removeBudget(categoryId);
}

export default async function BudgetsPage() {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const [categories, budgets, monthlyIncomeRaw] = await Promise.all([
    getAllCategoriesForUser(session.user.id),
    fetchBudgetOverview(session.user.id),
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { monthlyIncome: true },
    }),
  ]);

  const monthlyIncome = Number(monthlyIncomeRaw?.monthlyIncome ?? 0);

  const totalBudgeted = budgets.reduce((sum, budget) => sum + budget.amount, 0);
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/80">
            Plan ahead
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">Budgets</h1>
          <p className="text-sm text-slate-500">
            Calibrate each category and watch your spending glide within reach.
          </p>
        </div>
        <div className="rounded-3xl border border-white/60 bg-white/85 px-6 py-4 text-sm text-slate-600 shadow-[0_25px_80px_-60px_rgba(37,99,235,0.35)]">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Baseline income
          </p>
          <p className="text-lg font-semibold text-slate-900">
            {currencyFormatter.format(monthlyIncome)}
          </p>
        </div>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_90px_-60px_rgba(59,130,246,0.35)]">
        <h2 className="text-lg font-semibold text-slate-900">
          Add or update a budget
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Select a category and set how much you plan to spend this month.
        </p>
        <div className="mt-4">
          <BudgetForm
            categories={categories.map((category) => ({
              id: category.id,
              name: category.name,
            }))}
          />
          <p className="mt-3 text-xs text-slate-400">
            To update an existing budget, select the category again and enter a
            new amount.
          </p>
        </div>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_90px_-60px_rgba(139,92,246,0.35)]">
        <h2 className="text-lg font-semibold text-slate-900">Current budgets</h2>
        {budgets.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white/80 p-6 text-center text-sm text-slate-500">
            No budgets set yet. Add one above to start tracking spending limits.
          </p>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="grid gap-4 rounded-2xl border border-white/70 bg-white/70 p-6 text-sm text-slate-600 shadow-sm md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Budgeted this month
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {currencyFormatter.format(totalBudgeted)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Spent this month
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {currencyFormatter.format(totalSpent)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Remaining
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {currencyFormatter.format(totalBudgeted - totalSpent)}
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {budgets.map((budget) => {
                const remaining = budget.amount - budget.spent;
                const isOverBudget = remaining < 0;
                return (
                  <li
                    key={budget.id}
                    className="flex flex-col gap-4 rounded-2xl border border-white/70 bg-white/85 p-5 shadow-[0_20px_60px_-50px_rgba(79,70,229,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_30px_80px_-60px_rgba(99,102,241,0.45)] md:flex-row md:items-center md:gap-6"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p className="text-base font-semibold text-slate-900">
                            {budget.categoryName}
                          </p>
                          <p className="text-xs text-slate-500">
                            {currencyFormatter.format(budget.spent)} spent of {" "}
                            {currencyFormatter.format(budget.amount)}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isOverBudget
                              ? "bg-rose-100 text-rose-700"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {isOverBudget
                            ? `${currencyFormatter.format(Math.abs(remaining))} over`
                            : `${currencyFormatter.format(remaining)} left`}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${
                            isOverBudget ? "bg-rose-500" : "bg-indigo-500"
                          }`}
                          style={{ width: getProgressWidth(budget.spent, budget.amount) }}
                        />
                      </div>
                    </div>
                    <RemoveBudgetButton
                      onRemove={() => removeBudgetAction(budget.categoryId)}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
