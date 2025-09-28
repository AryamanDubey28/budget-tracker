"use server";

import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getServerAuthSession } from "@/lib/auth";

export type ProfileFormState =
  | {
      error: string;
      success?: never;
    }
  | {
      success: string;
      error?: never;
    }
  | undefined;

const profileSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name is required" })
    .min(1, "Name is required")
    .max(100, "Name is too long"),
  monthlyIncome: z.coerce
    .number({ invalid_type_error: "Monthly income must be a number" })
    .min(0, "Monthly income cannot be negative"),
});

export async function updateProfile(
  _prevState: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return { error: "You must be signed in" };
  }

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    monthlyIncome: formData.get("monthlyIncome"),
  });

  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? "Invalid input";
    return { error: firstError };
  }

  const { name, monthlyIncome } = parsed.data;

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name,
      monthlyIncome,
    },
  });

  return { success: "Profile updated" };
}
