import { describe, expect, it } from "vitest";

import { canTransitionWorkflow } from "@/lib/ai/workflow-state";

describe("workflow state transitions", () => {
  it("supports the main approval workflow", () => {
    expect(canTransitionWorkflow("draft", "planning")).toBe(true);
    expect(canTransitionWorkflow("planning", "running")).toBe(true);
    expect(canTransitionWorkflow("running", "awaiting_approval")).toBe(true);
    expect(canTransitionWorkflow("awaiting_approval", "completed")).toBe(true);
  });

  it("prevents terminal workflows from restarting", () => {
    expect(canTransitionWorkflow("completed", "running")).toBe(false);
    expect(canTransitionWorkflow("cancelled", "planning")).toBe(false);
  });
});
