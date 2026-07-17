import { routerOutputSchema, type RouterOutput } from "@/lib/ai/schemas";

export type PlannedWorkflowStep = {
  position: number;
  agent: RouterOutput["executionPlan"][number]["agent"];
  task: string;
  status: "pending";
};

export type ValidatedExecutionPlan = {
  routing: RouterOutput;
  steps: PlannedWorkflowStep[];
};

export function createValidatedExecutionPlan(input: unknown): ValidatedExecutionPlan {
  const routing = routerOutputSchema.parse(input);

  return {
    routing,
    steps: routing.executionPlan.map((step, position) => ({
      position,
      agent: step.agent,
      task: step.task,
      status: "pending",
    })),
  };
}
