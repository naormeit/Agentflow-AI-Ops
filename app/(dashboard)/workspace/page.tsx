import { ArrowUp, Check, FileText, Mail, MoreHorizontal, Paperclip, RotateCcw, X } from "lucide-react";

import { AgentTimeline } from "@/components/agents/agent-timeline";
import { QuotationPreview } from "@/components/quotations/quotation-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";

export const metadata = { title: "Workspace" };

export default function WorkspacePage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="AI workspace" title="Create a customer workflow" description="Describe the outcome. AgentFlow will plan the work, coordinate specialists, and pause when your approval is needed." action={<Button variant="secondary" size="sm"><RotateCcw className="size-4" /> New workflow</Button>} />

      <div className="grid min-h-[760px] overflow-hidden rounded-xl border border-neutral-200 bg-white xl:grid-cols-[0.78fr_1.22fr]">
        <section className="flex min-h-[640px] flex-col border-b border-neutral-200 xl:border-b-0 xl:border-r">
          <header className="flex items-center justify-between border-b border-neutral-200 p-4"><div><p className="text-sm font-bold">Workflow AF-WF-1048</p><p className="mt-0.5 text-xs text-neutral-500">Northstar Events · Combined request</p></div><button className="grid size-9 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100" aria-label="Workflow menu"><MoreHorizontal className="size-5" /></button></header>
          <div className="flex-1 space-y-6 overflow-y-auto p-5">
            <div className="ml-auto max-w-[88%] rounded-xl rounded-br-sm bg-neutral-900 px-4 py-3 text-sm leading-6 text-white">A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.</div>
            <div className="max-w-[94%] rounded-xl rounded-bl-sm border border-neutral-200 bg-neutral-50 p-4">
              <div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-md bg-blue-700 text-[10px] font-bold text-white">AF</span><p className="text-xs font-bold text-neutral-800">AgentFlow plan</p></div>
              <p className="mt-3 text-sm leading-6 text-neutral-700">I’ll retrieve your current T-shirt pricing, calculate a structured quotation, then draft a follow-up email using the quote details.</p>
              <div className="mt-4 rounded-lg border border-neutral-200 bg-white p-4"><AgentTimeline /></div>
            </div>
          </div>
          <div className="border-t border-neutral-200 p-4">
            <div className="rounded-xl border border-neutral-300 bg-white p-3 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
              <textarea aria-label="Workflow request" rows={3} defaultValue="" placeholder="Ask AgentFlow to answer, quote, follow up, or summarize..." className="w-full resize-none border-0 bg-transparent text-sm leading-6 outline-none placeholder:text-neutral-400" />
              <div className="mt-2 flex items-center justify-between"><button className="grid size-9 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100" aria-label="Attach document"><Paperclip className="size-4" /></button><button className="grid size-9 place-items-center rounded-lg bg-blue-700 text-white hover:bg-blue-800" aria-label="Send request"><ArrowUp className="size-4" /></button></div>
            </div>
            <p className="mt-2 text-center text-[11px] text-neutral-400">Generated business documents should be verified before use.</p>
          </div>
        </section>

        <section className="min-w-0 bg-neutral-50">
          <header className="flex flex-col gap-3 border-b border-neutral-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex items-center gap-2"><h2 className="text-sm font-bold">Output review</h2><Badge tone="warning">Approval required</Badge></div><p className="mt-1 text-xs text-neutral-500">Quotation and email draft are ready to verify.</p></div><div className="flex gap-2"><Button variant="ghost" size="sm"><X className="size-4" /> Reject</Button><Button size="sm"><Check className="size-4" /> Approve</Button></div></header>
          <div className="p-4 sm:p-6">
            <div className="mb-4 flex gap-1 rounded-lg border border-neutral-200 bg-white p-1"><button className="flex-1 rounded-md bg-neutral-900 px-3 py-2 text-xs font-semibold text-white"><FileText className="mr-1.5 inline size-3.5" /> Quotation</button><button className="flex-1 rounded-md px-3 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100"><Mail className="mr-1.5 inline size-3.5" /> Follow-up email</button></div>
            <QuotationPreview />
          </div>
        </section>
      </div>
    </div>
  );
}
