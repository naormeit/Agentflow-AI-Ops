import Link from "next/link";

import { Button } from "@/components/ui/button";

export const metadata = { title: "Create account" };

export default function SignUpPage() {
  return (
    <div>
      <p className="text-sm font-semibold text-blue-700">Get started</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">Create your AgentFlow account</h1>
      <p className="mt-3 text-sm leading-6 text-neutral-600">Set up a focused AI operations workspace for your business.</p>
      <form className="mt-8 space-y-4">
        <label className="block text-sm font-semibold text-neutral-800">Full name<input type="text" name="name" autoComplete="name" required placeholder="Neha Sharma" className="mt-2 h-11 w-full rounded-lg border border-neutral-300 px-3 font-normal shadow-sm" /></label>
        <label className="block text-sm font-semibold text-neutral-800">Work email<input type="email" name="email" autoComplete="email" required placeholder="you@company.com" className="mt-2 h-11 w-full rounded-lg border border-neutral-300 px-3 font-normal shadow-sm" /></label>
        <label className="block text-sm font-semibold text-neutral-800">Password<input type="password" name="password" autoComplete="new-password" minLength={8} required placeholder="At least 8 characters" className="mt-2 h-11 w-full rounded-lg border border-neutral-300 px-3 font-normal shadow-sm" /></label>
        <Button type="submit" className="mt-2 w-full">Create account</Button>
      </form>
      <p className="mt-7 text-center text-sm text-neutral-600">Already have an account? <Link href="/sign-in" className="font-semibold text-blue-700">Sign in</Link></p>
    </div>
  );
}
