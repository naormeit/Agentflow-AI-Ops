import {
  Activity,
  BarChart3,
  FileText,
  LayoutDashboard,
  MessageSquareText,
  ReceiptText,
  Settings,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "AgentFlow",
  tagline: "An AI operations team for small businesses.",
  description:
    "Coordinate specialized AI agents to answer questions, prepare quotations, draft follow-ups, and keep operations moving.",
} as const;

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const dashboardNavigation: NavigationItem[] = [
  { label: "Overview", href: "/overview", icon: LayoutDashboard },
  { label: "Workspace", href: "/workspace", icon: MessageSquareText },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Quotations", href: "/quotations", icon: ReceiptText },
  { label: "Activity", href: "/activity", icon: Activity },
  { label: "Insights", href: "/insights", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];
