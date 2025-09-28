import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getServerAuthSession } from "@/lib/auth";

const transactionSchema = z.object({
  amount: z.coerce
    .number({ invalid_type_error: "Amount is required" })
    .positive("Amount must be greater than zero"),
  description: z
    .string()
    .max(120, "Description is too long")
    .transform((value) => value.trim())
    .optional(),
  date: z
    .string({ required_error: "Date is required" })
    .refine((value) => !Number.isNaN(Date.parse(value)), "Enter a valid date"),
  categoryId: z
    .string({ required_error: "Category is required" })
    .min(1, "Category is required"),
  type: z.enum(["INCOME", "EXPENSE"], {
    required_error: "Type is required",
  }),
});

export type TransactionFormState =
  | {
      error: string;
      success?: never;
    }
  | {
      success: string;
      error?: never;
    }
  | undefined;

function normalizeDate(dateString: string) {
  const date = new Date(dateString);
  date.setHours(12, 0, 0, 0);
  return date;
}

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

function revalidateDataPages() {
  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/budgets");
}

export async function createTransaction(
  _prevState: TransactionFormState,
  formData: FormData,
): Promise<TransactionFormState> {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return { error: "You must be signed in" };
  }

  const parsed = transactionSchema.safeParse({
    amount: formData.get("amount"),
    description: formData.get("description"),
    date: formData.get("date"),
    categoryId: formData.get("categoryId"),
    type: formData.get("type"),
  });

  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? "Invalid input";
    return { error: firstError };
  }

  const { amount, description, date, categoryId, type } = parsed.data;

  await assertCategoryAccess(session.user.id, categoryId);

  await prisma.transaction.create({
    data: {
      userId: session.user.id,
      categoryId,
      amount,
      date: normalizeDate(date),
      description: description?.length ? description : null,
      type,
    },
  });

  revalidateDataPages();

  return { success: "Transaction recorded" };
}

export async function updateTransaction(
  transactionId: string,
  formData: FormData,
): Promise<TransactionFormState> {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return { error: "You must be signed in" };
  }

  const parsed = transactionSchema.safeParse({
    amount: formData.get("amount"),
    description: formData.get("description"),
    date: formData.get("date"),
    categoryId: formData.get("categoryId"),
    type: formData.get("type"),
  });

  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? "Invalid input";
    return { error: firstError };
  }

  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
    select: { userId: true },
  });

  if (!transaction || transaction.userId !== session.user.id) {
    return { error: "Transaction not found" };
  }

  const { amount, description, date, categoryId, type } = parsed.data;

  await assertCategoryAccess(session.user.id, categoryId);

  await prisma.transaction.update({
    where: { id: transactionId },
    data: {
      amount,
      description: description?.length ? description : null,
      date: normalizeDate(date),
      categoryId,
      type,
    },
  });

  revalidateDataPages();

  return { success: "Transaction updated" };
}

export async function deleteTransaction(transactionId: string) {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    throw new Error("You must be signed in");
  }

  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
    select: { userId: true },
  });

  if (!transaction || transaction.userId !== session.user.id) {
    throw new Error("Transaction not found");
  }

  await prisma.transaction.delete({
    where: { id: transactionId },
  });

  revalidateDataPages();
}
