import { FileText, MoreHorizontal, Search, UploadCloud } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { demoDocuments } from "@/config/demo-data";

export const metadata = { title: "Documents" };

export default function DocumentsPage() {
  return (
    <div className="space-y-7">
      <PageHeader title="Company documents" description="Upload trusted service, pricing, and policy material for the Knowledge Agent to use." action={<Button><UploadCloud className="size-4" /> Upload document</Button>} />
      <section className="rounded-xl border border-dashed border-neutral-300 bg-white p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-xl bg-blue-50 text-blue-700"><UploadCloud className="size-6" /></span>
        <h2 className="mt-4 text-sm font-bold text-neutral-950">Drop company documents here</h2>
        <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-neutral-500">PDF, DOCX, TXT, or CSV up to 20 MB. Files are processed within your organization boundary.</p>
        <Button variant="secondary" size="sm" className="mt-5">Choose files</Button>
      </section>
      <section className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-neutral-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="font-bold text-neutral-950">Document library</h2><p className="mt-1 text-xs text-neutral-500">3 documents · 42 searchable sections</p></div>
          <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-neutral-300 px-3 text-sm text-neutral-500 sm:max-w-xs"><Search className="size-4" /><span className="sr-only">Search documents</span><input type="search" placeholder="Search documents" className="w-full border-0 bg-transparent outline-none" /></label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500"><tr><th className="px-5 py-3">Document</th><th className="px-5 py-3">Size</th><th className="px-5 py-3">Uploaded</th><th className="px-5 py-3">Status</th><th className="w-12 px-5 py-3"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody className="divide-y divide-neutral-100">{demoDocuments.map((document) => <tr key={document.name} className="hover:bg-neutral-50"><td className="px-5 py-4"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-neutral-100"><FileText className="size-4 text-neutral-600" /></span><div><p className="font-semibold text-neutral-900">{document.name}</p><p className="mt-0.5 text-xs text-neutral-500">{document.type}</p></div></div></td><td className="px-5 py-4 text-neutral-600">{document.size}</td><td className="px-5 py-4 text-neutral-600">{document.uploaded}</td><td className="px-5 py-4"><Badge tone="success">{document.status}</Badge></td><td className="px-5 py-4"><button className="grid size-8 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100" aria-label={`Actions for ${document.name}`}><MoreHorizontal className="size-4" /></button></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
