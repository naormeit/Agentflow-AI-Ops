"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { dashboardNavigation } from "@/config/site";
import { cn } from "@/lib/utils/cn";

type NavigationLinksProps = {
  onNavigate?: () => void;
};

export function NavigationLinks({ onNavigate }: NavigationLinksProps) {
  const pathname = usePathname();

  return dashboardNavigation.map((item) => {
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
        className={cn(
          "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
          active
            ? "bg-blue-50 text-blue-800"
            : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950",
        )}
      >
        <item.icon className="size-[18px]" aria-hidden="true" />
        {item.label}
      </Link>
    );
  });
}
