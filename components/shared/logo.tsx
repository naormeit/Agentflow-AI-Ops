import Link from "next/link";

import { cn } from "@/lib/utils/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="AgentFlow home"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-blue-700 text-sm font-bold text-white">
        A
      </span>
      <span className="text-lg font-bold tracking-tight text-neutral-950">
        AgentFlow
      </span>
    </Link>
  );
}
