import { CheckCircle2, ChevronRight, Clock3, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { demoWorkflows } from "@/config/demo-data";

export const metadata = { title: "Activity" };

export default function ActivityPage() {
  return (
    <div className="space-y-7">
      <PageHeader title="Workflow activity" description="Trace completed work, agent handoffs, outputs, durations, and failures." />
      <section className="rounded-xl border border-neutral-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-neutral-200 p-5 sm:flex-row sm:items-center sm:justify-between"><label className="flex h-10 w-full items-center gap-2 rounded-lg border border-neutral-300 px-3 text-sm text-neutral-500 sm:max-w-sm"><Search className="size-4" /><span className="sr-only">Search workflows</span><input type="search" placeholder="Search workflow history" className="w-full border-0 bg-transparent outline-none" /></label><div className="flex gap-2"><Button variant="secondary" size="sm">All agents</Button><Button variant="secondary" size="sm">Last 30 days</Button></div></div>
        <div className="divide-y divide-neutral-100">{demoWorkflows.map((workflow, index) => <article key={workflow.title} className="grid gap-4 p-5 hover:bg-neutral-50 sm:grid-cols-[auto_1fr_auto] sm:items-center"><span className="grid size-10 place-items-center rounded-full bg-emerald-50 text-emerald-700"><CheckCircle2 className="size-5" /></span><div><div className="flex flex-wrap items-center gap-2"><h2 className="text-sm font-bold text-neutral-900">{workflow.title}</h2><Badge tone={workflow.status === "Completed" ? "success" : "warning"}>{workflow.status}</Badge></div><p className="mt-1 text-xs text-neutral-500">{workflow.customer} · {index === 0 ? "Router → Knowledge → Quotation → Follow-up" : "Router → Knowledge"}</p><p className="mt-2 inline-flex items-center gap-1 text-xs text-neutral-400"><Clock3 className="size-3.5" /> {index === 0 ? "6.4 seconds" : "2.1 seconds"} · {workflow.time}</p></div><button className="flex items-center gap-1 text-xs font-semibold text-blue-700">View outputs <ChevronRight className="size-4" /></button></article>)}</div>
      </section>
    </div>
  );
}
