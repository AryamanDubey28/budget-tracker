import Link from "next/link";
import type { Metadata } from "next";

import { LoginForm } from "./login-form";

type LoginPageProps = {
  searchParams: {
    callbackUrl?: string;
  };
};

export const metadata: Metadata = {
  title: "Log In | Smart Budget",
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.2),transparent_45%),linear-gradient(135deg,rgba(15,23,42,0.65),rgba(30,64,175,0.35))]" />
      <div className="absolute inset-0 -z-5 bg-[url('https://www.transparenttextures.com/patterns/asfalt.png')] opacity-20" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 rounded-3xl border border-white/20 bg-white/70 p-10 shadow-[0_50px_80px_-60px_rgba(15,23,42,0.8)] backdrop-blur-2xl lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden max-w-md flex-col gap-6 text-slate-50 lg:flex">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white/80">
            Smart Budget
          </p>
          <h1 className="text-4xl font-semibold leading-tight">
            Track smarter, spend calmer, save brighter.
          </h1>
          <p className="text-sm text-white/70">
            Sign in to pick up where you left off. Visualize your spending, set
            mindful budgets, and build habits that stick.
          </p>
          <div className="flex items-center gap-3 text-xs text-white/60">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 font-semibold text-white">
              01
            </span>
            <div>
              <p className="font-semibold text-white">Know your numbers</p>
              <p>Everything in one calm dashboard.</p>
            </div>
          </div>
        </div>
        <div className="w-full max-w-md justify-self-center rounded-2xl border border-slate-200/80 bg-white/95 p-10 shadow-[0_30px_70px_-50px_rgba(15,23,42,0.55)]">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
            <p className="text-sm text-slate-500">
              New to Smart Budget?{" "}
              <Link href="/signup" className="text-indigo-600 hover:underline">
                Create an account
              </Link>
            </p>
          </div>
          <div className="mt-8">
            <LoginForm callbackUrl={searchParams.callbackUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
