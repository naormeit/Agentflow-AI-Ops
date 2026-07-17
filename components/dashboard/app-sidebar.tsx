import { LifeBuoy } from "lucide-react";

import { NavigationLinks } from "@/components/dashboard/navigation-links";
import { Logo } from "@/components/shared/logo";

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-neutral-200 bg-white lg:flex">
      <div className="flex h-16 items-center border-b border-neutral-200 px-5">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Main navigation">
        <NavigationLinks />
      </nav>
      <div className="border-t border-neutral-200 p-3">
        <button className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-neutral-600 hover:bg-neutral-100">
          <LifeBuoy className="size-[18px]" aria-hidden="true" />
          Help & resources
        </button>
      </div>
    </aside>
  );
}
