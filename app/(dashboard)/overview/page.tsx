import Link from "next/link";
import { Clock3, FileCheck2, Plus, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { MetricCard } from "@/components/dashboard/metric-card";
import { AgentTimeline } from "@/components/agents/agent-timeline";
import { demoMetrics, demoQuotations, demoWorkflows } from "@/config/demo-data";

export const metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <div className="space-y-7">
      <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-700">Friday, 17 July</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">Good evening, Neha</h1>
          <p className="mt-2 text-sm text-neutral-600">Your AI team completed 6 workflows today. Two outputs are waiting for review.</p>
        </div>
        <Link href="/workspace" className={buttonVariants({ size: "lg" })}><Plus className="size-4" /> Start workflow</Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Business metrics">
        {demoMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.75fr]">
        <div className="rounded-xl border border-neutral-200 bg-white">
          <div className="flex items-center justify-between border-b border-neutral-200 p-5">
            <div><h2 className="font-bold text-neutral-950">Recent workflows</h2><p className="mt-1 text-xs text-neutral-500">Latest work across your agent team</p></div>
            <Link href="/activity" className="text-xs font-semibold text-blue-700">View all</Link>
          </div>
          <div className="divide-y divide-neutral-100">
            {demoWorkflows.map((workflow) => (
              <div key={workflow.title} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-neutral-100 text-neutral-600"><FileCheck2 className="size-5" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-neutral-900">{workflow.title}</p><p className="mt-1 text-xs text-neutral-500">{workflow.customer} · {workflow.time}</p></div>
                <Badge tone={workflow.status === "Completed" ? "success" : "warning"}>{workflow.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-xl border border-blue-200 bg-blue-50/50 p-5">
          <div className="flex items-center gap-2 text-blue-800"><Sparkles className="size-4" /><h2 className="text-sm font-bold">Daily AI summary</h2></div>
          <p className="mt-4 text-sm leading-6 text-neutral-700">Today your team prepared three quotations worth ₹1.67L and drafted four customer follow-ups. Northstar Events is the highest-value opportunity waiting for approval.</p>
          <div className="mt-5 rounded-lg border border-blue-100 bg-white/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700"><Clock3 className="size-4 text-amber-600" /> Suggested next action</div>
            <p className="mt-2 text-xs leading-5 text-neutral-600">Review quotation AF-2026-0024 before 5:00 PM to keep the delivery window.</p>
          </div>
        </aside>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-xl border border-neutral-200 bg-white p-5"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold">Workflow in progress</h2><p className="mt-1 text-xs text-neutral-500">Northstar Events · started 14 seconds ago</p></div><Badge tone="info">Running</Badge></div><AgentTimeline compact /></div>
        <div className="rounded-xl border border-neutral-200 bg-white"><div className="flex items-center justify-between border-b border-neutral-200 p-5"><div><h2 className="font-bold">Recent quotations</h2><p className="mt-1 text-xs text-neutral-500">Commercial documents created by your team</p></div><Link href="/quotations" className="text-xs font-semibold text-blue-700">View all</Link></div><div className="divide-y divide-neutral-100">{demoQuotations.map((quote) => <div key={quote.number} className="grid grid-cols-[1fr_auto] gap-3 p-5 sm:grid-cols-[1fr_1fr_auto]"><div><p className="text-sm font-semibold">{quote.number}</p><p className="mt-1 text-xs text-neutral-500">{quote.customer}</p></div><p className="hidden self-center text-sm text-neutral-600 sm:block">{quote.date}</p><div className="text-right"><p className="text-sm font-bold">{quote.total}</p><p className="mt-1 text-xs text-neutral-500">{quote.status}</p></div></div>)}</div></div>
      </section>
    </div>
  );
}
