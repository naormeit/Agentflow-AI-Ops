import { z } from "zod";

export const agentTypeSchema = z.enum([
  "knowledge",
  "quotation",
  "follow_up",
  "insights",
]);

export const routerOutputSchema = z
  .object({
    intent: z.enum([
      "quotation",
      "document_question",
      "follow_up",
      "summary",
      "combined",
    ]),
    confidence: z.number().min(0).max(1),
    requiresClarification: z.boolean(),
    clarificationQuestion: z.string().min(1).nullable(),
    executionPlan: z
      .array(
        z.object({
          agent: agentTypeSchema,
          task: z.string().min(3).max(500),
        }),
      )
      .min(1)
      .max(6),
  })
  .superRefine((output, context) => {
    if (output.requiresClarification && output.clarificationQuestion === null) {
      context.addIssue({
        code: "custom",
        message: "A clarification question is required when clarification is requested.",
        path: ["clarificationQuestion"],
      });
    }

    if (!output.requiresClarification && output.clarificationQuestion !== null) {
      context.addIssue({
        code: "custom",
        message: "Clarification question must be null when clarification is not required.",
        path: ["clarificationQuestion"],
      });
    }
  });

export type RouterOutput = z.infer<typeof routerOutputSchema>;
