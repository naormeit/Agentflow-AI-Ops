"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, Command, Menu, Search, X } from "lucide-react";

import { NavigationLinks } from "@/components/dashboard/navigation-links";
import { Logo } from "@/components/shared/logo";

export function TopBar() {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const navigationPanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!navigationOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNavigationOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = navigationPanelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [navigationOpen]);

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center border-b border-neutral-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:pl-[280px] lg:pr-8">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              ref={menuButtonRef}
              className="grid size-10 place-items-center rounded-lg text-neutral-600 hover:bg-neutral-100"
              aria-label="Open navigation"
              aria-expanded={navigationOpen}
              aria-controls="mobile-navigation"
              onClick={() => setNavigationOpen(true)}
            >
              <Menu className="size-5" />
            </button>
            <Logo className="hidden sm:inline-flex" />
          </div>
          <button className="hidden h-9 w-full max-w-sm items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-500 sm:flex">
            <Search className="size-4" aria-hidden="true" />
            <span className="flex-1 text-left">Search workflows and customers</span>
            <span className="flex items-center gap-1 rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-[11px] font-medium text-neutral-500">
              <Command className="size-3" />K
            </span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              className="grid size-10 place-items-center rounded-lg text-neutral-600 hover:bg-neutral-100"
              aria-label="Notifications"
            >
              <Bell className="size-5" />
            </button>
            <button className="flex items-center gap-2 rounded-lg p-1.5 pr-2 hover:bg-neutral-100">
              <span className="grid size-8 place-items-center rounded-full bg-neutral-900 text-xs font-bold text-white">
                NS
              </span>
              <span className="hidden text-left md:block">
                <span className="block text-xs font-semibold text-neutral-900">Neha Sharma</span>
                <span className="block text-[11px] text-neutral-500">Acme Print Co.</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {navigationOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-neutral-950/40"
            aria-label="Close navigation"
            onClick={() => setNavigationOpen(false)}
          />
          <aside
            ref={navigationPanelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="relative flex h-full w-[min(320px,85vw)] flex-col bg-white shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-5">
              <Logo />
              <button
                ref={closeButtonRef}
                className="grid size-10 place-items-center rounded-lg text-neutral-600 hover:bg-neutral-100"
                aria-label="Close navigation"
                onClick={() => setNavigationOpen(false)}
              >
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="Mobile main navigation">
              <NavigationLinks onNavigate={() => setNavigationOpen(false)} />
            </nav>
          </aside>
        </div>
      ) : null}
    </>
  );
}
