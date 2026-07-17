import { ArrowRight, Building2, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata = { title: "Set up your business" };

const inputClass = "mt-2 h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm shadow-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export default function OnboardingPage() {
  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between"><p className="text-sm font-semibold text-blue-700">Workspace setup</p><span className="text-xs text-neutral-500">Step 1 of 2</span></div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">Tell us about your business</h1>
      <p className="mt-3 text-sm leading-6 text-neutral-600">These defaults keep quotations consistent. You can change them at any time.</p>
      <form className="mt-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-neutral-800">Business name<input className={inputClass} placeholder="Acme Print Co." required /></label><label className="text-sm font-semibold text-neutral-800">Business type<select className={inputClass} defaultValue=""><option value="" disabled>Select type</option><option>Printing & merchandise</option><option>Agency</option><option>Professional services</option><option>Local services</option></select></label></div>
        <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-neutral-800">Currency<select className={inputClass} defaultValue="INR"><option>INR</option><option>USD</option><option>GBP</option><option>EUR</option></select></label><label className="text-sm font-semibold text-neutral-800">Default tax rate (%)<input type="number" min="0" max="100" className={inputClass} defaultValue="18" /></label></div>
        <label className="block text-sm font-semibold text-neutral-800">Brand description<textarea rows={3} className="mt-2 w-full rounded-lg border border-neutral-300 p-3 text-sm font-normal shadow-sm" placeholder="How should AgentFlow describe your business and communicate with customers?" /></label>
        <div className="rounded-xl border border-dashed border-neutral-300 p-5"><div className="flex items-start gap-3"><span className="grid size-10 place-items-center rounded-lg bg-blue-50 text-blue-700"><UploadCloud className="size-5" /></span><div className="flex-1"><p className="text-sm font-semibold">Add your first company document</p><p className="mt-1 text-xs leading-5 text-neutral-500">Optional. Upload services or pricing now, or add documents later.</p><button type="button" className="mt-3 text-xs font-semibold text-blue-700">Choose a file</button></div></div></div>
        <div className="flex items-center justify-between pt-2"><button type="button" className="text-sm font-semibold text-neutral-500">Skip for now</button><Button type="submit">Create workspace <ArrowRight className="size-4" /></Button></div>
      </form>
      <div className="mt-8 flex items-center gap-2 text-xs text-neutral-500"><Building2 className="size-4" /> Your setup is private to your organization.</div>
    </div>
  );
}
