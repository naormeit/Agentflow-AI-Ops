export const workflowStatuses = [
  "draft",
  "planning",
  "running",
  "awaiting_approval",
  "completed",
  "failed",
  "cancelled",
] as const;

export type WorkflowStatus = (typeof workflowStatuses)[number];

const allowedTransitions: Readonly<Record<WorkflowStatus, readonly WorkflowStatus[]>> = {
  draft: ["planning", "cancelled"],
  planning: ["running", "failed", "cancelled"],
  running: ["awaiting_approval", "completed", "failed", "cancelled"],
  awaiting_approval: ["running", "completed", "cancelled"],
  completed: [],
  failed: ["planning", "cancelled"],
  cancelled: [],
};

export function canTransitionWorkflow(from: WorkflowStatus, to: WorkflowStatus): boolean {
  return allowedTransitions[from].includes(to);
}
