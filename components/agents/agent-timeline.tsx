import { Check, Circle, LoaderCircle } from "lucide-react";

import { demoAgentSteps } from "@/config/demo-data";

const statusIcon = {
  complete: Check,
  active: LoaderCircle,
  pending: Circle,
};

type TimelineProps = {
  compact?: boolean;
};

export function AgentTimeline({ compact = false }: TimelineProps) {
  return (
    <ol className="relative">
      {demoAgentSteps.map((step, index) => {
        const Icon = statusIcon[step.status];
        const last = index === demoAgentSteps.length - 1;
        return (
          <li key={step.agent} className="relative flex gap-3 pb-5 last:pb-0">
            {!last ? <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-neutral-200" aria-hidden="true" /> : null}
            <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full border ${step.status === "complete" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-blue-200 bg-blue-50 text-blue-700"}`}>
              <Icon className={`size-4 ${step.status === "active" ? "animate-spin" : ""}`} />
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-neutral-900">{step.agent}</p>
                  <p className="mt-0.5 text-sm font-medium text-neutral-700">{step.title}</p>
                </div>
                <span className="shrink-0 text-xs text-neutral-400">{step.duration}</span>
              </div>
              {!compact ? <p className="mt-1 text-xs leading-5 text-neutral-500">{step.summary}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
