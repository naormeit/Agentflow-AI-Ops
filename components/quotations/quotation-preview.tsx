import { Badge } from "@/components/ui/badge";

export function QuotationPreview() {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white shadow-sm">
      <header className="flex flex-col gap-4 border-b border-neutral-200 p-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-bold text-neutral-950">Acme Print Co.</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">22 Residency Road, Bengaluru, Karnataka 560025</p>
          <p className="text-xs text-neutral-500">hello@acmeprint.example · +91 80 4567 8900</p>
        </div>
        <div className="sm:text-right">
          <div className="flex items-center gap-2 sm:justify-end"><h2 className="text-xl font-bold">Quotation</h2><Badge tone="warning">Draft</Badge></div>
          <p className="mt-2 text-xs text-neutral-500">AF-2026-0024 · 17 Jul 2026</p>
          <p className="text-xs text-neutral-500">Valid until 31 Jul 2026</p>
        </div>
      </header>
      <div className="grid gap-6 border-b border-neutral-200 p-6 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">Prepared for</p>
          <p className="mt-2 text-sm font-bold text-neutral-900">Aarav Mehta</p>
          <p className="text-sm text-neutral-600">Northstar Events</p>
          <p className="text-sm text-neutral-600">aarav@northstar.example</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">Project</p>
          <p className="mt-2 text-sm font-bold text-neutral-900">Branded event T-shirts</p>
          <p className="text-sm text-neutral-600">Delivery estimate: 10–12 business days</p>
        </div>
      </div>
      <div className="overflow-x-auto px-6 py-4">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-neutral-400">
            <tr><th className="py-3 font-semibold">Description</th><th className="py-3 text-right font-semibold">Qty</th><th className="py-3 text-right font-semibold">Unit price</th><th className="py-3 text-right font-semibold">Amount</th></tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            <tr><td className="py-4"><span className="font-semibold text-neutral-900">180 GSM cotton T-shirts</span><span className="block text-xs text-neutral-500">Front logo, two-colour screen print</span></td><td className="py-4 text-right">200 pcs</td><td className="py-4 text-right">₹240.00</td><td className="py-4 text-right font-semibold">₹48,000.00</td></tr>
            <tr><td className="py-4"><span className="font-semibold text-neutral-900">Screen setup</span><span className="block text-xs text-neutral-500">Two reusable colour screens</span></td><td className="py-4 text-right">1 set</td><td className="py-4 text-right">₹2,000.00</td><td className="py-4 text-right font-semibold">₹2,000.00</td></tr>
          </tbody>
        </table>
      </div>
      <div className="flex justify-end border-t border-neutral-200 p-6">
        <dl className="w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-neutral-500">Subtotal</dt><dd>₹50,000.00</dd></div>
          <div className="flex justify-between"><dt className="text-neutral-500">Volume discount (6%)</dt><dd className="text-emerald-700">−₹3,000.00</dd></div>
          <div className="flex justify-between"><dt className="text-neutral-500">GST (18%)</dt><dd>₹8,460.00</dd></div>
          <div className="mt-3 flex justify-between border-t border-neutral-200 pt-3 text-base font-bold"><dt>Total</dt><dd>₹55,460.00</dd></div>
        </dl>
      </div>
      <footer className="border-t border-neutral-200 bg-neutral-50 p-5 text-xs leading-5 text-neutral-500">
        Pricing retrieved from Services-and-Pricing-2026.pdf. Please verify quantities, artwork, tax treatment, and delivery dates before approval.
      </footer>
    </article>
  );
}
