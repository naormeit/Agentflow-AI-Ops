import { describe, expect, it } from "vitest";

import { followUpOutputSchema, quotationOutputSchema, routerOutputSchema } from "@/lib/ai/schemas";
import { createValidatedExecutionPlan } from "@/lib/ai/orchestrator";

describe("agent output contracts", () => {
  it("accepts a valid combined router plan", () => {
    const rawPlan = {
      intent: "combined",
      confidence: 0.97,
      requiresClarification: false,
      clarificationQuestion: null,
      executionPlan: [
        { agent: "knowledge", task: "Retrieve current T-shirt pricing." },
        { agent: "quotation", task: "Create a quotation for 200 units." },
        { agent: "follow_up", task: "Draft a customer follow-up email." },
      ],
    };
    const result = routerOutputSchema.safeParse(rawPlan);

    expect(result.success).toBe(true);
    expect(createValidatedExecutionPlan(rawPlan).steps).toEqual([
      { position: 0, agent: "knowledge", task: "Retrieve current T-shirt pricing.", status: "pending" },
      { position: 1, agent: "quotation", task: "Create a quotation for 200 units.", status: "pending" },
      { position: 2, agent: "follow_up", task: "Draft a customer follow-up email.", status: "pending" },
    ]);
  });

  it("rejects clarification without a question", () => {
    const result = routerOutputSchema.safeParse({
      intent: "quotation",
      confidence: 0.6,
      requiresClarification: true,
      clarificationQuestion: null,
      executionPlan: [{ agent: "quotation", task: "Prepare the quotation." }],
    });

    expect(result.success).toBe(false);
  });

  it("requires human approval for generated business outputs", () => {
    const quotation = quotationOutputSchema.safeParse({
      customer: { name: "Aarav Mehta", company: "Northstar Events", email: "aarav@example.com" },
      currency: "INR",
      items: [{ description: "T-shirt", quantity: 200, unit: "item", unitPrice: 240, lineTotal: 48_000 }],
      subtotal: 48_000,
      discountAmount: 0,
      taxRate: 18,
      taxAmount: 8_640,
      total: 56_640,
      notes: [],
      missingInformation: [],
      requiresApproval: false,
    });
    const followUp = followUpOutputSchema.safeParse({
      recipientEmail: "aarav@example.com",
      subject: "Your quotation",
      body: "Please review the attached quotation.",
      tone: "professional",
      requiresApproval: false,
    });

    expect(quotation.success).toBe(false);
    expect(followUp.success).toBe(false);
  });
});
