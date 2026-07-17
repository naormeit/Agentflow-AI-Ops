export const demoMetrics = [
  { label: "Workflows completed", value: "24", change: "+8 this week" },
  { label: "Quotations created", value: "11", change: "₹4.2L total value" },
  { label: "Follow-ups drafted", value: "18", change: "5 awaiting review" },
  { label: "Time saved", value: "9.5h", change: "Estimated this week" },
] as const;

export const demoWorkflows = [
  {
    title: "Quotation for 200 branded T-shirts",
    customer: "Northstar Events",
    status: "Completed",
    time: "12 min ago",
  },
  {
    title: "Service policy question",
    customer: "Meera Shah",
    status: "Completed",
    time: "1 hr ago",
  },
  {
    title: "Website maintenance renewal",
    customer: "Mango Tree Cafe",
    status: "Review needed",
    time: "Yesterday",
  },
] as const;

export const demoDocuments = [
  {
    name: "Services-and-Pricing-2026.pdf",
    type: "PDF",
    size: "1.8 MB",
    uploaded: "17 Jul 2026",
    status: "Ready",
  },
  {
    name: "Brand-Guidelines.docx",
    type: "DOCX",
    size: "846 KB",
    uploaded: "16 Jul 2026",
    status: "Ready",
  },
  {
    name: "Terms-of-Service.pdf",
    type: "PDF",
    size: "512 KB",
    uploaded: "14 Jul 2026",
    status: "Ready",
  },
] as const;

export const demoQuotations = [
  {
    number: "AF-2026-0024",
    customer: "Northstar Events",
    status: "Draft",
    date: "17 Jul 2026",
    total: "₹55,460",
  },
  {
    number: "AF-2026-0023",
    customer: "Mango Tree Cafe",
    status: "Approved",
    date: "16 Jul 2026",
    total: "₹38,940",
  },
  {
    number: "AF-2026-0022",
    customer: "Brightside Studio",
    status: "Sent",
    date: "15 Jul 2026",
    total: "₹72,800",
  },
] as const;

export const demoAgentSteps = [
  {
    agent: "Router Agent",
    title: "Planned the workflow",
    summary: "Identified a combined quotation and follow-up request.",
    status: "complete",
    duration: "0.8s",
  },
  {
    agent: "Knowledge Agent",
    title: "Retrieved pricing details",
    summary: "Used Services-and-Pricing-2026.pdf, page 4.",
    status: "complete",
    duration: "1.6s",
  },
  {
    agent: "Quotation Agent",
    title: "Calculated quotation totals",
    summary: "Prepared 200 units with print setup, tax, and volume discount.",
    status: "complete",
    duration: "2.3s",
  },
  {
    agent: "Follow-up Agent",
    title: "Prepared email draft",
    summary: "Created a professional customer email for review.",
    status: "active",
    duration: "Working",
  },
] as const;
