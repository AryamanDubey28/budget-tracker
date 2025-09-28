import { TransactionType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { ensureDefaultCategories } from "./categories";
import { getCurrentMonthRange } from "./date-range";

export async function fetchDashboardData(userId: string) {
  const { start, end } = getCurrentMonthRange();

  const transactions = await prisma.transaction.findMany({
    where: {
      userId,
      date: {
        gte: start,
        lte: end,
      },
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      date: "desc",
    },
  });

  let incomeTotal = 0;
  let expenseTotal = 0;
  const spendingByCategory = new Map<string, number>();

  transactions.forEach((transaction) => {
    if (transaction.type === TransactionType.INCOME) {
      incomeTotal += Number(transaction.amount);
    } else {
      expenseTotal += Number(transaction.amount);
      const key = transaction.category?.name ?? "Uncategorized";
      spendingByCategory.set(
        key,
        (spendingByCategory.get(key) ?? 0) + Number(transaction.amount),
      );
    }
  });

  return {
    incomeTotal,
    expenseTotal,
    net: incomeTotal - expenseTotal,
    spendingByCategory: Array.from(spendingByCategory.entries()).map(
      ([name, amount]) => ({ name, amount }),
    ),
  };
}

export async function fetchBudgetOverview(userId: string) {
  const { start, end } = getCurrentMonthRange();

  const budgets = await prisma.budget.findMany({
    where: { userId },
    include: {
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      category: {
        name: "asc",
      },
    },
  });

  const spendByCategory = await prisma.transaction.groupBy({
    where: {
      userId,
      type: TransactionType.EXPENSE,
      date: {
        gte: start,
        lte: end,
      },
    },
    by: ["categoryId"],
    _sum: {
      amount: true,
    },
  });

  const spentLookup = new Map(
    spendByCategory.map((item) => [item.categoryId, Number(item._sum.amount ?? 0)]),
  );

  return budgets.map((budget) => ({
    id: budget.id,
    categoryId: budget.categoryId,
    categoryName: budget.category?.name ?? "Uncategorized",
    amount: Number(budget.amount),
    spent: spentLookup.get(budget.categoryId) ?? 0,
  }));
}

export async function fetchAllTransactions(userId: string) {
  const transactions = await prisma.transaction.findMany({
    where: { userId },
    include: {
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      date: "desc",
    },
  });

  return transactions.map((transaction) => ({
    ...transaction,
    amount: Number(transaction.amount),
  }));
}

export async function fetchCategoriesWithUsage(userId: string) {
  await ensureDefaultCategories();

  const categories = await prisma.category.findMany({
    where: {
      OR: [{ userId }, { userId: null }],
    },
    orderBy: {
      name: "asc",
    },
  });

  const usageCounts = await prisma.transaction.groupBy({
    where: { userId },
    by: ["categoryId"],
    _count: {
      categoryId: true,
    },
  });

  const usageLookup = new Map(
    usageCounts.map((item) => [item.categoryId, item._count.categoryId]),
  );

  return categories.map((category) => ({
    ...category,
    isDefault: category.userId === null,
    usageCount: usageLookup.get(category.id) ?? 0,
  }));
}
