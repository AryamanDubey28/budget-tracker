import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getServerAuthSession } from "@/lib/auth";

const budgetSchema = z.object({
  categoryId: z
    .string({ required_error: "Category is required" })
    .min(1, "Category is required"),
  amount: z.coerce
    .number({ invalid_type_error: "Amount is required" })
    .min(0, "Budget must be zero or more"),
});

export type BudgetFormState =
  | {
      error: string;
      success?: never;
    }
  | {
      success: string;
      error?: never;
    }
  | undefined;

async function assertCategoryAccess(userId: string, categoryId: string) {
  const category = await prisma.category.findFirst({
    where: {
      id: categoryId,
      OR: [{ userId }, { userId: null }],
    },
  });

  if (!category) {
    throw new Error("Category not found");
  }
}

function revalidateBudgetPages() {
  revalidatePath("/budgets");
  revalidatePath("/dashboard");
}

export async function setBudget(
  _prevState: BudgetFormState,
  formData: FormData,
): Promise<BudgetFormState> {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return { error: "You must be signed in" };
  }

  const parsed = budgetSchema.safeParse({
    categoryId: formData.get("categoryId"),
    amount: formData.get("amount"),
  });

  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? "Invalid input";
    return { error: firstError };
  }

  const { categoryId, amount } = parsed.data;

  await assertCategoryAccess(session.user.id, categoryId);

  await prisma.budget.upsert({
    where: {
      userId_categoryId: { userId: session.user.id, categoryId },
    },
    update: { amount },
    create: {
      userId: session.user.id,
      categoryId,
      amount,
    },
  });

  revalidateBudgetPages();

  return { success: "Budget saved" };
}

export async function removeBudget(categoryId: string) {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    throw new Error("You must be signed in");
  }

  await prisma.budget.delete({
    where: {
      userId_categoryId: { userId: session.user.id, categoryId },
    },
  });

  revalidateBudgetPages();
}
