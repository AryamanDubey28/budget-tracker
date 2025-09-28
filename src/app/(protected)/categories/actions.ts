import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getServerAuthSession } from "@/lib/auth";

const categorySchema = z
  .string({ required_error: "Name is required" })
  .min(1, "Name is required")
  .max(50, "Name is too long");

export type CategoryFormState =
  | {
      error: string;
      success?: never;
    }
  | {
      success: string;
      error?: never;
    }
  | undefined;

export async function createCategory(
  _prevState: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return { error: "You must be signed in" };
  }

  const parsed = categorySchema.safeParse(formData.get("name"));

  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? "Invalid input";
    return { error: firstError };
  }

  const name = parsed.data.trim();

  await prisma.category.create({
    data: {
      name,
      userId: session.user.id,
    },
  });

  revalidatePath("/categories");

  return { success: "Category created" };
}

export async function renameCategory(categoryId: string, formData: FormData) {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    throw new Error("You must be signed in");
  }

  const existing = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { userId: true },
  });

  if (!existing || existing.userId !== session.user.id) {
    throw new Error("You can only edit your own categories");
  }

  const parsed = categorySchema.safeParse(formData.get("name"));

  if (!parsed.success) {
    throw new Error(parsed.error.errors[0]?.message ?? "Invalid input");
  }

  await prisma.category.update({
    where: { id: categoryId },
    data: {
      name: parsed.data.trim(),
    },
  });

  revalidatePath("/categories");
}

export async function deleteCategory(categoryId: string) {
  "use server";

  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    throw new Error("You must be signed in");
  }

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { userId: true },
  });

  if (!category || category.userId !== session.user.id) {
    throw new Error("You can only delete your own categories");
  }

  const relatedTransactions = await prisma.transaction.count({
    where: { categoryId },
  });

  if (relatedTransactions > 0) {
    throw new Error(
      "Remove or reassign transactions before deleting this category",
    );
  }

  await prisma.category.delete({
    where: { id: categoryId },
  });

  revalidatePath("/categories");
}
