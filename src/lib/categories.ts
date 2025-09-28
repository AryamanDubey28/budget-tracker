import { prisma } from "@/lib/prisma";

export const DEFAULT_CATEGORY_NAMES = [
  "Housing",
  "Groceries",
  "Transport",
  "Utilities",
  "Entertainment",
  "Dining Out",
  "Healthcare",
  "Savings",
  "Education",
  "Travel",
  "Miscellaneous",
] as const;

export async function ensureDefaultCategories() {
  await Promise.all(
    DEFAULT_CATEGORY_NAMES.map(async (name) => {
      const existing = await prisma.category.findFirst({
        where: { name, userId: null },
      });

      if (!existing) {
        await prisma.category.create({
          data: {
            name,
            userId: null,
          },
        });
      }
    }),
  );
}

export async function getAllCategoriesForUser(userId: string) {
  await ensureDefaultCategories();

  return prisma.category.findMany({
    where: {
      OR: [{ userId }, { userId: null }],
    },
    orderBy: {
      name: "asc",
    },
  });
}
