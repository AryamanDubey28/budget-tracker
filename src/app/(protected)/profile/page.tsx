import Link from "next/link";

import { prisma } from "@/lib/prisma";
import { getServerAuthSession } from "@/lib/auth";

import { ProfileForm } from "./profile-form";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await getServerAuthSession();

  if (!session?.user?.id) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      monthlyIncome: true,
      createdAt: true,
    },
  });

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500/80">
          Settings
        </p>
        <h1 className="text-4xl font-semibold text-slate-900">Profile</h1>
        <p className="text-sm text-slate-500">
          Update the details tied to your account. Need help?{" "}
          <Link href="mailto:support@example.com" className="text-indigo-600">
            Contact support
          </Link>
        </p>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_90px_-60px_rgba(59,130,246,0.35)]">
        <dl className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/70 bg-white/85 p-5 shadow-sm">
            <dt className="text-xs uppercase tracking-wide text-slate-400">
              Member since
            </dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">
              {user.createdAt.toLocaleDateString()}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/85 p-5 shadow-sm">
            <dt className="text-xs uppercase tracking-wide text-slate-400">
              Account email
            </dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">
              {user.email ?? "Not set"}
            </dd>
          </div>
        </dl>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-[0_30px_90px_-60px_rgba(99,102,241,0.35)]">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900">Account details</h2>
          <p className="text-sm text-slate-500">
            Keep your name and baseline income up to date to tailor insights.
          </p>
        </div>
        <ProfileForm
          name={user.name ?? ""}
          email={user.email ?? ""}
          monthlyIncome={user.monthlyIncome?.toString() ?? "0"}
        />
      </div>
    </div>
  );
}
