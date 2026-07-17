import { z } from "zod";

const calculationInputSchema = z.object({
  items: z.array(
    z.object({
      quantity: z.number().positive(),
      unitPrice: z.number().nonnegative(),
    }),
  ).min(1),
  discountAmount: z.number().nonnegative().default(0),
  taxRate: z.number().min(0).max(100),
});

export type QuotationCalculationInput = z.input<typeof calculationInputSchema>;

export type QuotationTotals = {
  lineTotals: number[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
};

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateQuotationTotals(input: QuotationCalculationInput): QuotationTotals {
  const parsed = calculationInputSchema.parse(input);
  const lineTotals = parsed.items.map((item) => roundCurrency(item.quantity * item.unitPrice));
  const subtotal = roundCurrency(lineTotals.reduce((sum, value) => sum + value, 0));

  if (parsed.discountAmount > subtotal) {
    throw new RangeError("Discount amount cannot exceed the quotation subtotal.");
  }

  const taxableAmount = roundCurrency(subtotal - parsed.discountAmount);
  const taxAmount = roundCurrency(taxableAmount * (parsed.taxRate / 100));
  const total = roundCurrency(taxableAmount + taxAmount);

  return {
    lineTotals,
    subtotal,
    discountAmount: roundCurrency(parsed.discountAmount),
    taxAmount,
    total,
  };
}
