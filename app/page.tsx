import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleCheck,
  FileSearch,
  Mail,
  ReceiptText,
  Route,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils/cn";

const workflowSteps = [
  { icon: Route, label: "Router", action: "Created a 3-step execution plan", status: "Complete" },
  { icon: FileSearch, label: "Knowledge", action: "Found pricing in Services.pdf", status: "Complete" },
  { icon: ReceiptText, label: "Quotation", action: "Calculated ₹55,460 total", status: "Complete" },
  { icon: Mail, label: "Follow-up", action: "Email draft ready for review", status: "Review" },
];

export default function LandingPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#f8f8f6]">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-600 md:flex" aria-label="Primary">
            <a href="#product" className="hover:text-neutral-950">Product</a>
            <a href="#workflow" className="hover:text-neutral-950">How it works</a>
            <a href="#benefits" className="hover:text-neutral-950">Benefits</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}>
              Sign in
            </Link>
            <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
              Start free
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:py-28">
        <div>
          <Badge tone="info" className="mb-6">Built for small business operations</Badge>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-neutral-950 sm:text-6xl">
            Turn customer requests into completed business workflows.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
            AgentFlow coordinates specialized AI agents to answer questions, prepare quotations, draft follow-ups, and keep your operations moving.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
              Start your first workflow <ArrowRight className="size-4" />
            </Link>
            <Link href="/overview" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              View demo workspace
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
            {["No credit card", "Review before sending", "Set up in minutes"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check className="size-4 text-emerald-700" /> {item}
              </span>
            ))}
          </div>
        </div>

        <div id="product" className="relative">
          <div className="overflow-hidden rounded-2xl border border-neutral-300 bg-white shadow-[0_24px_60px_rgba(23,23,23,0.10)]">
            <div className="flex h-12 items-center justify-between border-b border-neutral-200 px-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-neutral-300" />
                <span className="size-2.5 rounded-full bg-neutral-300" />
                <span className="size-2.5 rounded-full bg-neutral-300" />
              </div>
              <span className="text-xs font-semibold text-neutral-500">AgentFlow workspace</span>
              <span className="w-10" />
            </div>
            <div className="grid min-h-[460px] md:grid-cols-[0.92fr_1.08fr]">
              <div className="border-b border-neutral-200 p-5 md:border-b-0 md:border-r">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">Customer request</p>
                <div className="mt-3 rounded-xl bg-neutral-100 p-4 text-sm leading-6 text-neutral-800">
                  A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-neutral-950">Execution plan</p>
                  <ol className="mt-3 space-y-4">
                    {workflowSteps.map((step) => (
                      <li key={step.label} className="flex gap-3">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
                          <step.icon className="size-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-neutral-900">{step.label} Agent</p>
                            <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700">{step.status}</span>
                          </div>
                          <p className="mt-0.5 text-xs leading-5 text-neutral-500">{step.action}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="bg-neutral-50 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-500">Quotation</p>
                    <p className="mt-0.5 text-sm font-bold text-neutral-950">AF-2026-0024</p>
                  </div>
                  <Badge tone="warning">Needs approval</Badge>
                </div>
                <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-4">
                  <div className="flex justify-between border-b border-neutral-200 pb-4">
                    <div>
                      <p className="text-sm font-bold">Acme Print Co.</p>
                      <p className="mt-1 text-xs text-neutral-500">Prepared for Northstar Events</p>
                    </div>
                    <ReceiptText className="size-5 text-blue-700" />
                  </div>
                  <div className="py-4 text-xs">
                    <div className="flex justify-between py-2"><span>Branded cotton T-shirts × 200</span><span className="font-medium">₹48,000</span></div>
                    <div className="flex justify-between py-2"><span>Screen setup</span><span className="font-medium">₹2,000</span></div>
                    <div className="mt-3 flex justify-between border-t border-neutral-200 pt-4 text-sm font-bold"><span>Total</span><span>₹55,460</span></div>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold"><Mail className="size-4 text-blue-700" /> Follow-up draft</div>
                  <p className="mt-3 text-xs leading-5 text-neutral-600">Hi Aarav, thank you for sharing your T-shirt requirements. I’ve prepared a detailed quotation for your review...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="border-y border-neutral-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">One calm operations workspace</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">Move faster without losing control.</h2>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 md:grid-cols-3">
            {[
              { icon: Sparkles, title: "Specialists, coordinated", text: "Each agent owns a clear job while the Router manages handoffs and workflow state." },
              { icon: ShieldCheck, title: "Approval stays with you", text: "Review quotations and email drafts before anything leaves your workspace." },
              { icon: CircleCheck, title: "Answers grounded in context", text: "Use your own services, pricing, and policy documents with visible source references." },
            ].map((benefit) => (
              <article key={benefit.title} className="bg-white p-7">
                <span className="grid size-10 place-items-center rounded-lg bg-blue-50 text-blue-700"><benefit.icon className="size-5" /></span>
                <h3 className="mt-5 text-lg font-bold text-neutral-950">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950">From request to review in one visible flow.</h2>
            <p className="mt-4 text-base leading-7 text-neutral-600">AgentFlow shows each handoff, source, output, and approval checkpoint—without exposing private model reasoning.</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Add business context", "Upload services, pricing, and policy documents."],
              ["02", "Describe the outcome", "Ask naturally for an answer, quotation, follow-up, or combined workflow."],
              ["03", "Watch agents collaborate", "See concise task summaries, sources, statuses, and handoffs."],
              ["04", "Review and approve", "Verify business documents and decide what moves forward."],
            ].map(([number, title, text]) => (
              <li key={number} className="rounded-xl border border-neutral-200 bg-white p-6">
                <span className="text-xs font-bold text-blue-700">{number}</span>
                <h3 className="mt-4 font-bold text-neutral-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-neutral-950 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Give repetitive work to your AI operations team.</h2>
            <p className="mt-3 text-neutral-400">Start with one customer request. Keep every output under your control.</p>
          </div>
          <Link href="/sign-up" className={cn(buttonVariants({ size: "lg" }), "bg-white text-neutral-950 hover:bg-neutral-100")}>Get started <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Logo />
          <p>© 2026 AgentFlow. Built for small teams with big workloads.</p>
        </div>
      </footer>
    </main>
  );
}
