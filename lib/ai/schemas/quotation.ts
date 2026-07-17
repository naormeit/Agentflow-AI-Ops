import { z } from "zod";

export const quotationItemSchema = z.object({
  description: z.string().min(1).max(500),
  quantity: z.number().positive(),
  unit: z.string().min(1).max(50),
  unitPrice: z.number().nonnegative(),
  lineTotal: z.number().nonnegative(),
});

export const quotationOutputSchema = z.object({
  customer: z.object({
    name: z.string(),
    company: z.string(),
    email: z.union([z.email(), z.literal("")]),
  }),
  currency: z.string().length(3).toUpperCase(),
  items: z.array(quotationItemSchema).min(1),
  subtotal: z.number().nonnegative(),
  discountAmount: z.number().nonnegative(),
  taxRate: z.number().min(0).max(100),
  taxAmount: z.number().nonnegative(),
  total: z.number().nonnegative(),
  notes: z.array(z.string().min(1).max(500)).max(12),
  missingInformation: z.array(z.string().min(1).max(200)).max(12),
  requiresApproval: z.literal(true),
});

export type QuotationOutput = z.infer<typeof quotationOutputSchema>;
