import { Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";

export const metadata = { title: "Settings" };

const inputClass = "mt-2 h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm shadow-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export default function SettingsPage() {
  return (
    <div className="space-y-7">
      <PageHeader title="Settings" description="Manage business identity, quotation defaults, AI preferences, and account controls." action={<Button><Save className="size-4" /> Save changes</Button>} />
      <div className="grid gap-6 xl:grid-cols-[220px_1fr]">
        <nav className="h-fit rounded-xl border border-neutral-200 bg-white p-2 text-sm" aria-label="Settings sections">{["Business profile","Quotation defaults","AI preferences","Data & account"].map((item,index) => <a key={item} href={`#section-${index}`} className={`block rounded-lg px-3 py-2.5 font-medium ${index === 0 ? "bg-blue-50 text-blue-800" : "text-neutral-600 hover:bg-neutral-100"}`}>{item}</a>)}</nav>
        <div className="space-y-6">
          <section id="section-0" className="rounded-xl border border-neutral-200 bg-white p-6"><h2 className="font-bold">Business profile</h2><p className="mt-1 text-xs text-neutral-500">Shown on customer-facing quotations and messages.</p><div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="text-sm font-semibold text-neutral-700">Business name<input className={inputClass} defaultValue="Acme Print Co." /></label><label className="text-sm font-semibold text-neutral-700">Business type<select className={inputClass} defaultValue="Printing & merchandise"><option>Printing & merchandise</option><option>Professional services</option><option>Agency</option></select></label><label className="text-sm font-semibold text-neutral-700 sm:col-span-2">Business address<textarea rows={3} className="mt-2 w-full rounded-lg border border-neutral-300 p-3 text-sm shadow-sm" defaultValue="22 Residency Road, Bengaluru, Karnataka 560025" /></label></div></section>
          <section id="section-1" className="rounded-xl border border-neutral-200 bg-white p-6"><h2 className="font-bold">Quotation defaults</h2><p className="mt-1 text-xs text-neutral-500">Applied to new quotations and always editable during review.</p><div className="mt-6 grid gap-5 sm:grid-cols-3"><label className="text-sm font-semibold text-neutral-700">Currency<select className={inputClass} defaultValue="INR"><option>INR</option><option>USD</option><option>GBP</option></select></label><label className="text-sm font-semibold text-neutral-700">Default tax (%)<input type="number" className={inputClass} defaultValue="18" min="0" max="100" /></label><label className="text-sm font-semibold text-neutral-700">Validity (days)<input type="number" className={inputClass} defaultValue="14" min="1" /></label></div></section>
          <section id="section-2" className="rounded-xl border border-neutral-200 bg-white p-6"><h2 className="font-bold">AI preferences</h2><p className="mt-1 text-xs text-neutral-500">Set default writing style while retaining approval checkpoints.</p><div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="text-sm font-semibold text-neutral-700">Default email tone<select className={inputClass}><option>Professional</option><option>Warm</option><option>Concise</option></select></label><label className="text-sm font-semibold text-neutral-700">Summary detail<select className={inputClass}><option>Concise</option><option>Detailed</option></select></label></div><label className="mt-5 flex items-start gap-3 rounded-lg border border-neutral-200 p-4"><input type="checkbox" defaultChecked className="mt-1 size-4 accent-blue-700" /><span><span className="block text-sm font-semibold">Always require email approval</span><span className="mt-1 block text-xs leading-5 text-neutral-500">AgentFlow never sends email in the MVP. This control keeps the approval rule visible.</span></span></label></section>
          <section id="section-3" className="rounded-xl border border-red-200 bg-white p-6"><h2 className="font-bold text-red-800">Data & account controls</h2><p className="mt-2 text-sm text-neutral-600">Export organization data or request account deletion. Destructive actions require identity confirmation.</p><div className="mt-5 flex flex-wrap gap-3"><Button variant="secondary">Export data</Button><Button variant="danger">Delete account</Button></div></section>
        </div>
      </div>
    </div>
  );
}
