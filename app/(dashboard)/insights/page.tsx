import { ArrowUpRight, BarChart3, Clock3, FileText, Mail, ReceiptText, type LucideIcon } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/shared/page-header";
import { demoMetrics } from "@/config/demo-data";

export const metadata = { title: "Insights" };

const trend = [35, 52, 40, 68, 57, 82, 74];

const timeSavedBreakdown: ReadonlyArray<{
  icon: LucideIcon;
  label: string;
  time: string;
}> = [
  { icon: ReceiptText, label: "Quotations", time: "4h 15m" },
  { icon: Mail, label: "Follow-ups", time: "2h 40m" },
  { icon: FileText, label: "Document answers", time: "1h 55m" },
  { icon: BarChart3, label: "Summaries", time: "40m" },
];

export default function InsightsPage() {
  return (
    <div className="space-y-7">
      <PageHeader title="Operational insights" description="A focused view of completed work and the time your team has reclaimed." />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{demoMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}</section>
      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <article className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-start justify-between"><div><h2 className="font-bold">Workflow completion trend</h2><p className="mt-1 text-xs text-neutral-500">Completed workflows over the last 7 days</p></div><span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><ArrowUpRight className="size-4" /> 18%</span></div>
          <div className="mt-8 flex h-56 items-end gap-3 border-b border-neutral-200 px-2" aria-label="Workflow trend bar chart">{trend.map((height, index) => <div key={height + index} className="flex flex-1 flex-col items-center justify-end gap-2"><div className="w-full max-w-12 rounded-t bg-blue-600" style={{ height: `${height}%` }} /><span className="pb-2 text-[10px] text-neutral-400">{["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"][index]}</span></div>)}</div>
        </article>
        <article className="rounded-xl border border-neutral-200 bg-white p-5"><div className="flex items-center gap-2"><Clock3 className="size-4 text-blue-700" /><h2 className="font-bold">Estimated time saved</h2></div><p className="mt-5 text-4xl font-bold tracking-tight">9h 30m</p><p className="mt-2 text-sm text-neutral-500">Across 24 completed workflows this week</p><div className="mt-6 space-y-4">{timeSavedBreakdown.map((item) => <div key={item.label} className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-neutral-100 text-neutral-600"><item.icon className="size-4" /></span><span className="flex-1 text-sm text-neutral-600">{item.label}</span><span className="text-sm font-semibold">{item.time}</span></div>)}</div></article>
      </section>
    </div>
  );
}
