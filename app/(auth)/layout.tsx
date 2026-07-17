import Link from "next/link";

import { Logo } from "@/components/shared/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main-content" className="grid min-h-screen bg-white lg:grid-cols-[0.92fr_1.08fr]">
      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-16">
        <Logo />
        <div className="my-auto w-full max-w-md self-center py-14">{children}</div>
        <p className="text-xs text-neutral-500">
          By continuing, you agree to the <Link href="#" className="underline">Terms</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
        </p>
      </section>
      <aside className="hidden bg-neutral-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <p className="text-sm font-semibold text-blue-300">AgentFlow</p>
        <div className="max-w-xl">
          <blockquote className="text-3xl font-semibold leading-tight tracking-tight">
            “We turned a customer request into a ready-to-review quote and follow-up in under a minute.”
          </blockquote>
          <p className="mt-6 text-sm text-neutral-400">Neha Sharma · Acme Print Co.</p>
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div><p className="text-2xl font-bold">24</p><p className="mt-1 text-neutral-400">workflows this week</p></div>
          <div><p className="text-2xl font-bold">9.5h</p><p className="mt-1 text-neutral-400">estimated saved</p></div>
          <div><p className="text-2xl font-bold">100%</p><p className="mt-1 text-neutral-400">human approved</p></div>
        </div>
      </aside>
    </main>
  );
}
