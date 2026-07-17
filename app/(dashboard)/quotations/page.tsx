import { Eye, Filter, Plus, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { demoQuotations } from "@/config/demo-data";

export const metadata = { title: "Quotations" };

export default function QuotationsPage() {
  return (
    <div className="space-y-7">
      <PageHeader title="Quotations" description="Review commercial documents created through customer workflows." action={<Button><Plus className="size-4" /> Create quotation</Button>} />
      <section className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-neutral-200 p-5 sm:flex-row sm:items-center">
          <label className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-neutral-300 px-3 text-sm text-neutral-500 sm:max-w-sm"><Search className="size-4" /><span className="sr-only">Search quotations</span><input type="search" placeholder="Search number or customer" className="w-full border-0 bg-transparent outline-none" /></label>
          <Button variant="secondary" size="sm"><Filter className="size-4" /> Filter</Button>
          <select aria-label="Quotation status" className="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-700"><option>All statuses</option><option>Draft</option><option>Approved</option><option>Sent</option></select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-neutral-50 text-xs uppercase tracking-wider text-neutral-500"><tr><th className="px-5 py-3">Quotation</th><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Created</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Total</th><th className="px-5 py-3 text-right">Action</th></tr></thead><tbody className="divide-y divide-neutral-100">{demoQuotations.map((quote) => <tr key={quote.number} className="hover:bg-neutral-50"><td className="px-5 py-4 font-semibold text-neutral-900">{quote.number}</td><td className="px-5 py-4 text-neutral-600">{quote.customer}</td><td className="px-5 py-4 text-neutral-600">{quote.date}</td><td className="px-5 py-4"><Badge tone={quote.status === "Approved" ? "success" : quote.status === "Draft" ? "warning" : "info"}>{quote.status}</Badge></td><td className="px-5 py-4 text-right font-semibold">{quote.total}</td><td className="px-5 py-4 text-right"><button className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"><Eye className="size-4" /> View</button></td></tr>)}</tbody></table>
        </div>
      </section>
      <div className="rounded-xl border border-neutral-200 bg-white p-5 text-sm text-neutral-600"><strong className="text-neutral-900">Verification notice:</strong> AgentFlow recomputes subtotal, discounts, tax, and total in application code. Users must still verify commercial and tax details before approval.</div>
    </div>
  );
}
