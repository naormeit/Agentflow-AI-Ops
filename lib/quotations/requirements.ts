export type QuotationRequirements = {
  description?: string;
  quantity?: number;
  unitPrice?: number;
  currency?: string;
  taxRate?: number;
};

export function findMissingQuotationInformation(
  requirements: QuotationRequirements,
): string[] {
  const missing: string[] = [];

  if (!requirements.description?.trim()) missing.push("Item or service description");
  if (requirements.quantity === undefined || requirements.quantity <= 0) missing.push("Valid quantity");
  if (requirements.unitPrice === undefined || requirements.unitPrice < 0) missing.push("Reliable unit price");
  if (!requirements.currency?.trim()) missing.push("Currency");
  if (requirements.taxRate === undefined || requirements.taxRate < 0 || requirements.taxRate > 100) missing.push("Applicable tax rate");

  return missing;
}
