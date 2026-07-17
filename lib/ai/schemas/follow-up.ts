import { z } from "zod";

export const followUpOutputSchema = z.object({
  recipientEmail: z.union([z.email(), z.literal("")]),
  subject: z.string().min(1).max(200),
  body: z.string().min(1).max(10_000),
  tone: z.enum(["professional", "warm", "concise"]),
  requiresApproval: z.literal(true),
});

export type FollowUpOutput = z.infer<typeof followUpOutputSchema>;
