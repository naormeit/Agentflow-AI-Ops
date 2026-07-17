import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div>
      <p className="text-sm font-semibold text-blue-700">Welcome back</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">Sign in to AgentFlow</h1>
      <p className="mt-3 text-sm leading-6 text-neutral-600">Continue managing customer work from one coordinated workspace.</p>
      <form className="mt-8 space-y-5">
        <label className="block text-sm font-semibold text-neutral-800">
          Email address
          <input type="email" name="email" autoComplete="email" required placeholder="you@company.com" className="mt-2 h-11 w-full rounded-lg border border-neutral-300 px-3 font-normal shadow-sm placeholder:text-neutral-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="block text-sm font-semibold text-neutral-800">
          <span className="flex items-center justify-between"><span>Password</span><Link href="#" className="text-xs font-semibold text-blue-700 hover:text-blue-800">Forgot password?</Link></span>
          <input type="password" name="password" autoComplete="current-password" required placeholder="Enter your password" className="mt-2 h-11 w-full rounded-lg border border-neutral-300 px-3 font-normal shadow-sm placeholder:text-neutral-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
        </label>
        <Button type="submit" className="w-full">Sign in <ArrowRight className="size-4" /></Button>
      </form>
      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-neutral-400"><span className="h-px flex-1 bg-neutral-200" />or<span className="h-px flex-1 bg-neutral-200" /></div>
      <Button variant="secondary" className="w-full" type="button">Continue with Google</Button>
      <p className="mt-7 text-center text-sm text-neutral-600">New to AgentFlow? <Link href="/sign-up" className="font-semibold text-blue-700">Create an account</Link></p>
    </div>
  );
}
