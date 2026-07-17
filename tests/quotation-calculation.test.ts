import { describe, expect, it } from "vitest";

import { calculateQuotationTotals } from "@/lib/quotations/calculate";
import { findMissingQuotationInformation } from "@/lib/quotations/requirements";

describe("quotation calculations", () => {
  it("recomputes line totals, discount, tax, and grand total", () => {
    expect(
      calculateQuotationTotals({
        items: [
          { quantity: 200, unitPrice: 240 },
          { quantity: 1, unitPrice: 2_000 },
        ],
        discountAmount: 3_000,
        taxRate: 18,
      }),
    ).toEqual({
      lineTotals: [48_000, 2_000],
      subtotal: 50_000,
      discountAmount: 3_000,
      taxAmount: 8_460,
      total: 55_460,
    });
  });

  it("rejects a discount larger than the subtotal", () => {
    expect(() =>
      calculateQuotationTotals({
        items: [{ quantity: 1, unitPrice: 100 }],
        discountAmount: 101,
        taxRate: 18,
      }),
    ).toThrow("Discount amount cannot exceed");
  });

  it("identifies pricing and tax information that must not be invented", () => {
    expect(findMissingQuotationInformation({ description: "Branded T-shirt", quantity: 200, currency: "INR" })).toEqual([
      "Reliable unit price",
      "Applicable tax rate",
    ]);
  });
});
