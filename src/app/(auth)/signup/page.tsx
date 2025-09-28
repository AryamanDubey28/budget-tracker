import Link from "next/link";
import type { Metadata } from "next";

import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Sign Up | Smart Budget",
};

export default function SignupPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(236,72,153,0.22),transparent_45%),linear-gradient(135deg,rgba(15,23,42,0.7),rgba(79,70,229,0.45))]" />
      <div className="absolute inset-0 -z-5 bg-[url('https://www.transparenttextures.com/patterns/asfalt.png')] opacity-20" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 rounded-3xl border border-white/20 bg-white/70 p-10 shadow-[0_50px_80px_-60px_rgba(15,23,42,0.8)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hidden max-w-md flex-col gap-6 text-slate-50 lg:flex">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white/80">
            Create harmony
          </p>
          <h1 className="text-4xl font-semibold leading-tight">
            Build healthier habits with a budgeting home you&apos;ll love.
          </h1>
          <p className="text-sm text-white/70">
            Monitor income, capture expenses, and stay aligned with your goals
            in minutes a day.
          </p>
          <div className="grid gap-4 text-sm text-white/80">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
              <p className="font-semibold text-white">Real-time dashboards</p>
              <p>Know exactly where your money flows with calming visuals.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
              <p className="font-semibold text-white">Budgets that stick</p>
              <p>Set monthly limits and celebrate progress, not perfection.</p>
            </div>
          </div>
        </div>
        <div className="w-full max-w-md justify-self-center rounded-2xl border border-slate-200/80 bg-white/95 p-10 shadow-[0_30px_70px_-50px_rgba(15,23,42,0.55)]">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-semibold text-slate-900">
              Create your account
            </h2>
            <p className="text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="text-indigo-600 hover:underline">
                Log in
              </Link>
            </p>
          </div>
          <div className="mt-8">
            <SignupForm />
          </div>
        </div>
      </div>
    </div>
  );
}
