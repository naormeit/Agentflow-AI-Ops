# AgentFlow UI/UX Specification

**Version:** 1.0
**Design target:** Desktop-first responsive web application
**Reference viewport:** 1440 × 1024 px
**Accessibility target:** WCAG 2.2 AA

This document is the handoff contract for recreating AgentFlow in Figma and implementing it in code. Values are expressed as design tokens and pixel dimensions; implementation may use equivalent rem-based values.

## 1. Design principles

### Calm operational clarity

AgentFlow is an operations tool, not a spectacle. Prioritize what is happening, what source was used, what output exists, and whether the user must act. Decorative elements must not compete with operational state.

### Visible coordination, private reasoning

Expose agent name, task, status, duration, concise action summary, source references, output, and approval state. Never present chain-of-thought, hidden model reasoning, or a fake “thinking transcript.”

### Human authority at consequential moments

Quotations and email drafts always show a review state. Approval and rejection are visually distinct, adjacent to the artifact, and never implied by passive navigation.

### Information before decoration

Use border, spacing, typography, and grouping as the primary hierarchy tools. Limit shadows and color. Do not use background blobs, neon glows, or non-functional AI illustrations.

### Progressive density

Landing and onboarding are spacious. Dashboard pages are compact enough for routine use. Workspace and data tables support scanning while retaining readable type and touch-safe controls.

### Honest states

Use specific labels: “Processing document,” “Draft ready for review,” “No reliable price found,” and “Email draft—not sent.” Do not use vague “AI magic” copy.

## 2. Color tokens

### Core palette

| Token | Hex | Usage |
| --- | --- | --- |
| `canvas` | `#F7F7F5` | Application page background |
| `surface` | `#FFFFFF` | Cards, panels, sidebar, tables |
| `surface-subtle` | `#FAFAF9` | Artifact canvas, table header, inset panels |
| `text-primary` | `#171717` | Headings, high-emphasis content |
| `text-secondary` | `#525252` | Body text and table cells |
| `text-muted` | `#737373` | Metadata and helper copy |
| `text-disabled` | `#A3A3A3` | Disabled content only |
| `border-default` | `#E5E5E5` | Card and table borders |
| `border-strong` | `#D4D4D4` | Inputs, dropzones, dividers needing emphasis |
| `brand-50` | `#EFF6FF` | Active navigation and informational background |
| `brand-100` | `#DBEAFE` | Brand borders and focus halo |
| `brand-600` | `#2563EB` | Links and secondary brand emphasis |
| `brand-700` | `#1D4ED8` | Primary buttons and icons |
| `brand-800` | `#1E40AF` | Primary hover and active text |
| `success-50` | `#ECFDF5` | Success background |
| `success-700` | `#047857` | Success text and icon |
| `warning-50` | `#FFFBEB` | Review/warning background |
| `warning-700` | `#B45309` | Review/warning text |
| `error-50` | `#FEF2F2` | Error background |
| `error-700` | `#B91C1C` | Error text and destructive action |

### Usage rules

- Brand blue is the only product accent. Use it for primary actions, active navigation, focus, selected tabs, and informational state.
- Do not use brand color as a large page background.
- Success, warning, and error colors must always pair with text or an icon—not color alone.
- Body copy on white uses `text-secondary`; headings use `text-primary`.
- Disabled controls must retain readable contrast and show a disabled cursor.

## 3. Typography scale

Primary family: Geist. Fallbacks: Inter, system UI, sans-serif. Use tabular numerals for monetary totals and metrics.

| Style | Size / line | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| Display | 60 / 64 | 700 | -3% | Landing hero desktop only |
| H1 | 32 / 40 | 700 | -2% | App page title |
| H2 | 24 / 32 | 700 | -1.5% | Major section or artifact title |
| H3 | 18 / 26 | 700 | -0.5% | Card and subsection title |
| Body large | 18 / 30 | 400 | 0 | Landing support copy |
| Body | 14 / 22 | 400 | 0 | Default product copy |
| Body strong | 14 / 22 | 600 | 0 | Row titles and labels |
| Small | 12 / 18 | 400 | 0 | Metadata and helper text |
| Small strong | 12 / 18 | 600 | 0 | Compact actions and statuses |
| Eyebrow | 12 / 16 | 700 | 14% | Section label, uppercase |
| Metric | 30 / 36 | 700 | -2% | Dashboard values |

Mobile landing display becomes 40 / 44. App H1 becomes 28 / 34. Avoid font sizes below 11 px; 11 px is allowed only for non-essential metadata.

## 4. Spacing scale

Use an 8 px base grid with 4 px half-steps.

| Token | Value | Typical use |
| --- | --- | --- |
| `space-0.5` | 2 | Fine optical adjustment |
| `space-1` | 4 | Icon/text micro-gap |
| `space-2` | 8 | Control internal gap |
| `space-3` | 12 | Compact row gap |
| `space-4` | 16 | Default control/card spacing |
| `space-5` | 20 | Compact card padding |
| `space-6` | 24 | Default card padding |
| `space-8` | 32 | Section internal spacing |
| `space-10` | 40 | Major grouping |
| `space-12` | 48 | Desktop section gap |
| `space-16` | 64 | Landing section padding |
| `space-20` | 80 | Large landing section padding |
| `space-28` | 112 | Hero vertical padding desktop |

Do not mix arbitrary gaps inside one component family. Table cell padding is 16 vertical × 20 horizontal. Dashboard page sections use a 24 px vertical gap.

## 5. Border-radius values

| Token | Value | Usage |
| --- | --- | --- |
| `radius-sm` | 6 | Tags, compact inner controls |
| `radius-md` | 8 | Inputs, buttons, nav items |
| `radius-lg` | 12 | Cards, panels, tables, modals |
| `radius-xl` | 16 | Landing product preview only |
| `radius-full` | 999 | Avatar and status pill |

Avoid nesting multiple 12 px rounded containers without at least 12 px separation. Do not use pill shapes for primary buttons.

## 6. Shadow values

| Token | Value | Usage |
| --- | --- | --- |
| `shadow-none` | none | Default cards and tables |
| `shadow-control` | `0 1px 2px rgba(23,23,23,.05)` | Inputs and small popovers |
| `shadow-panel` | `0 8px 24px rgba(23,23,23,.08)` | Modal, command menu |
| `shadow-preview` | `0 24px 60px rgba(23,23,23,.10)` | Landing interface preview only |

Borders are preferred to shadows. Never stack more than one shadow.

## 7. Breakpoints

| Name | Minimum | Intent |
| --- | --- | --- |
| `sm` | 640 | Two-column compact forms, horizontal button groups |
| `md` | 768 | Landing navigation, split content cards |
| `lg` | 1024 | Persistent sidebar, desktop page gutters |
| `xl` | 1280 | Split workspace and multi-panel dashboard |
| `2xl` | 1536 | Maximum-width canvas; do not indefinitely stretch content |

Design frames to create: 1440 desktop, 1024 tablet landscape, 768 tablet, 390 mobile, and 320 accessibility stress frame.

## 8. Grid behavior

- Application grid: fixed 256 px sidebar at `lg+`; remaining width is content.
- Content grid uses 12 conceptual columns with 24 px gutters at `xl+`.
- Dashboard metric cards: four columns at `xl`, two at `sm`, one below `sm`.
- Overview primary row: approximately 8/4 columns.
- Workspace: conversation 5/12 and artifact 7/12 at `xl+`; stacked below `xl`.
- Forms: two columns at `sm+`; labels or fields can span both.
- Do not squeeze tables to fit mobile. Use horizontal overflow and preserve a 680–760 px minimum table width.

## 9. Sidebar dimensions

- Width: 256 px.
- Height: viewport, fixed left.
- Header: 64 px high, 20 px horizontal padding, bottom border.
- Navigation padding: 20 px vertical, 12 px horizontal.
- Navigation item: 40 px high, 8 px radius, 12 px horizontal padding, 12 px icon gap.
- Icon: 18 px. Label: 14 px medium.
- Active state: `brand-50` background, `brand-800` text; no left accent bar.
- Footer help area: bottom border divider, 12 px padding.
- At widths below 1024 px, replace with a 320 px maximum drawer opened from the top bar. Drawer uses a scrim and traps focus.

## 10. Page container dimensions

- Top bar height: 64 px, sticky.
- Desktop content offset: 256 px left.
- App page padding: 32 px horizontal and 36 px vertical at `lg+`; 24 px at tablet; 16 px mobile.
- Maximum app content width: 1440 px, centered within available area.
- Landing maximum width: 1280 px with 32 px desktop gutters and 20 px mobile gutters.
- Readable text width: 640–720 px.
- Page header bottom margin: 24–28 px.

## 11. Button variants

All buttons use 8 px radius, 14 px semibold label, centered icon/label with 8 px gap, and 2 px focus ring plus 2 px ring offset.

| Variant | Default | Hover | Disabled |
| --- | --- | --- | --- |
| Primary | brand-700 / white | brand-800 | 50% opacity |
| Secondary | white / primary text / strong border | subtle surface | 50% opacity |
| Ghost | transparent / secondary text | neutral-100 | 50% opacity |
| Destructive | error-700 / white | darker red | 50% opacity |

Sizes: small 36 px high / 12 px horizontal; medium 40 / 16; large 48 / 20; icon 40 × 40. Loading replaces the leading icon with a 16 px spinner and keeps button width stable. Destructive actions in modals use explicit verbs such as “Delete document.”

## 12. Input variants

- Default input height: 44 px on auth/onboarding, 40 px in dense app forms.
- Border: `border-strong`; radius 8; white background; 12 px horizontal padding.
- Label: 14 px semibold with 8 px gap to control.
- Placeholder: muted; never replaces the visible label.
- Focus: brand-600 border plus 2 px `brand-100` halo.
- Error: error-700 border, error-50 background optional, error message 12 px below with error icon.
- Disabled: neutral-100 background and disabled text.
- Textarea: minimum 88 px; resize vertically unless embedded in the fixed workspace composer.
- Select: native accessible behavior for MVP; use a chevron and preserve 44 px target.
- Search: leading 16 px search icon, clear button when populated.
- File dropzone: dashed strong border, upload icon, supported types and size; active drag uses brand border and brand-50 background.

## 13. Card variants

### Standard card

White surface, 1 px default border, 12 px radius, no shadow, 20–24 px padding.

### Metric card

Label at top, metric at 12 px spacing, supporting comparison at 8 px. No decorative chart unless it adds a clear trend.

### Inset card

Subtle surface, 1 px border, 8 px radius, 16 px padding. Used for action cues and source details.

### Review card

White surface with a warning badge near the title and approval actions in the header. Artifact itself remains neutral; warning color identifies state, not the entire canvas.

### Error card

Error-50 optional background, error border, clear title, user-safe explanation, retry action, and correlation reference when available.

## 14. Table styles

- Container: white, 1 px border, 12 px radius, clipped corners.
- Toolbar: 20 px padding, bottom border; search left and filters right when space allows.
- Header: subtle surface, 12 px uppercase semibold, 8% letter spacing.
- Row height: minimum 64 px; cell padding 16 × 20.
- Row separators: neutral-100; no zebra striping.
- Hover: subtle surface.
- Numeric/money columns: right aligned and tabular.
- Primary identifier: semibold primary text. Secondary metadata appears beneath in 12 px muted text.
- Actions: text action or overflow menu at far right; action header has visually hidden label.
- Mobile: horizontal scroll with a visible edge hint; do not hide critical amount or status columns without an alternate card view.

## 15. Modal behavior

- Use modals for focused confirmation or compact editing, not large workflow artifacts.
- Desktop width: 480 px default, 640 px large. Mobile: bottom sheet or 16 px inset full-width dialog.
- Scrim: black at 40% opacity.
- Header and footer remain visible if body scrolls.
- Focus moves to the modal title/first control, remains trapped, and returns to trigger on close.
- Escape closes non-destructive modals. Destructive operations require explicit confirmation button.
- Clicking scrim may close safe modals but not an in-progress destructive confirmation.

## 16. Toast behavior

- Position: top right desktop, top center mobile beneath safe area.
- Width: 360 px max desktop; 16 px edge inset mobile.
- Duration: 4 seconds success/info, 7 seconds warning/error; errors remain if action is required.
- Include icon, short title, optional one-line detail, close button, and at most one action.
- Use toast for completed background feedback, not form validation or workflow progress.
- Announce with `role=status`; errors use `role=alert`.

## 17. Empty states

Empty states contain: functional icon, direct title, one-sentence explanation, one primary action, and optional secondary help link. No decorative illustration.

- Documents: “Add your company knowledge” + Upload document.
- Quotations: “No quotations yet” + Create quotation.
- Activity: “No workflows to show” + Start workflow.
- Search: “No matches” + Clear filters.
- Insights: “Complete a workflow to unlock insights” + Start workflow.

Keep empty-state content within 480 px and center it vertically only when the panel has at least 360 px height.

## 18. Loading states

- Route loading: use structural skeletons matching final layout; avoid full-page spinners.
- Button loading: spinner and present-tense label such as “Creating workflow…”.
- Document processing: persistent status badge plus progress copy; indeterminate if extraction progress is unavailable.
- Agent execution: active timeline step uses a small rotating icon and verb phrase. Completed steps remain stable.
- Artifact generation: retain panel dimensions and show labeled skeleton blocks.
- Prevent duplicate submissions while loading.
- If loading exceeds 10 seconds, add reassuring copy and a safe leave/retry option when applicable.

## 19. Error states

Error copy has three layers: what failed, what the user can do, and an optional technical reference. Never expose provider payloads or secrets.

- Inline validation appears below the field and focuses the first invalid input on submit.
- Recoverable workflow error stays in the failed timeline step with Retry.
- Document failure shows Failed status, safe cause category, and Reprocess/Delete actions.
- Page data error preserves shell/navigation and offers Retry.
- Permission error explains that the active organization does not grant access; do not reveal whether the target entity exists.
- Offline or timeout copy distinguishes connection failure from AI validation failure.

## 20. Mobile behavior

- Top bar remains 64 px. Sidebar becomes an accessible drawer.
- Page padding is 16 px; cards use 16–20 px padding.
- Page header stacks action below description and stretches primary action where useful.
- Workspace stacks conversation above artifact. A compact sticky review bar appears at the bottom while an artifact needs approval.
- Artifact tabs remain horizontally scrollable and 44 px high.
- Quotation preview uses horizontal table scrolling and keeps totals full width below.
- Dashboard cards collapse to one column under 640 px.
- Multi-column forms collapse to one column.
- Avoid fixed-height panels on small screens; use document scroll.
- Maintain readable ordering: page context → status → content → action.

## 21. Keyboard and focus states

- Tab order follows visible reading order.
- All interactive elements use a 2 px brand focus ring and 2 px offset.
- Skip link appears on focus before navigation and targets main content.
- `Cmd/Ctrl + K` opens global search/command menu.
- `Escape` closes menus, drawers, and safe modals.
- Workspace composer: `Enter` submits only when configured; default multiline behavior uses Enter for newline and `Cmd/Ctrl + Enter` to submit.
- Approval shortcuts are not enabled by default to avoid accidental actions.
- Timeline steps are not focusable unless they open detail.
- Status changes and validation errors use live regions.

## 22. Screen-by-screen wireframe descriptions

### Landing page

Frame begins with a 64 px white navigation bar. Hero is a two-column grid: 5 columns of copy and CTAs, 7 columns of a realistic product preview. Preview shows a request, four agent steps, quotation summary, and email excerpt. Below are three equal benefit panels, a two-column workflow explanation with four numbered cards, a dark final CTA band, and a minimal footer.

### Sign-in and sign-up

Desktop uses a 45/55 split. Left is a white form column with logo at top and legal copy at bottom. Form width is 448 px maximum. Right is near-black with testimonial and three proof metrics. Mobile removes the right panel. Validation occupies reserved space below controls.

### Onboarding

Uses the auth shell. A progress label sits above a two-column form. Optional upload is a compact dashed panel. Footer actions place Skip left and Continue right. Step two, if used, previews defaults and confirms workspace creation.

### Overview

Page header contains date, greeting, summary, and Start workflow. Four metric cards follow. Main grid places Recent workflows on the left and Daily AI summary on the right. Second grid places compact live timeline left and recent quotations right. At tablet/mobile, every panel stacks in this order.

### AI workspace

Page header sits above a bordered 12-column work surface. Left 5 columns contain workflow identity, conversation, embedded plan/timeline, and composer. Right 7 columns contain output-review header, approval actions, artifact tabs, and quotation/email preview on a subtle canvas. At mobile, conversation comes first; generated output follows and approval actions become sticky.

### Documents

Header with Upload action. A horizontal dropzone follows. Library card contains title/count, search, and table. Status is a badge. Row menu contains View source, Reprocess, and Delete. Empty state replaces library body, not the entire page.

### Quotations

Header with Create action. Table toolbar includes search, filter trigger, and status select. Detail page/side route shows a printable A4-like white quotation, customer/company blocks, line-item table, totals, notes, validity, source notice, and review actions.

### Activity

Header, search/filter toolbar, then vertically stacked workflow rows. Each row shows terminal icon, title, status, customer, agent chain, duration, relative timestamp, and View outputs. Expanded detail reveals step timeline and failure detail.

### Insights

Header, four metrics, then two panels only: seven-day workflow trend and time-saved breakdown. Below, optional recent summary text may appear, but no additional decorative chart.

### Settings

Desktop uses 220 px section navigation and fluid content. Sections are independent cards for business profile, quote defaults, AI preferences, and data/account. Save action is in the page header. Mobile replaces section navigation with a select or horizontally scrollable tabs.

## 23. Component hierarchy

```text
RootLayout
├── MarketingLayout
│   ├── MarketingHeader → Logo, Navigation, CTA
│   ├── Hero → CopyBlock, ProductPreview
│   ├── BenefitGrid → BenefitCard
│   ├── WorkflowExplainer → StepCard
│   └── Footer
├── AuthLayout
│   ├── Logo
│   ├── AuthForm → Field, ValidationMessage, Button
│   └── ProofPanel
└── DashboardLayout
    ├── AppSidebar → NavigationItem, HelpLink
    ├── TopBar → MobileMenu, CommandSearch, Notifications, UserMenu
    └── PageContainer
        ├── PageHeader
        ├── Overview → MetricCard, WorkflowList, DailySummary, QuotationList
        ├── Workspace
        │   ├── ConversationPanel → Message, ExecutionPlan, Composer
        │   ├── AgentTimeline → AgentStep
        │   └── ArtifactPanel → ArtifactTabs, QuotationPreview, EmailPreview, ApprovalBar
        ├── Documents → Dropzone, DocumentToolbar, DocumentTable
        ├── Quotations → QuotationToolbar, QuotationTable, QuotationPreview
        ├── Activity → ActivityToolbar, WorkflowActivityRow, StepDetail
        ├── Insights → MetricCard, WorkflowTrend, TimeSavedBreakdown
        └── Settings → SettingsNav, SettingsSection, ConfirmDialog
```

Reusable primitives follow shadcn/ui conventions: Button, Badge, Input, Textarea, Select, Card, Table, Tabs, Dialog, DropdownMenu, Tooltip, Skeleton, Alert, and Toast.

## 24. Interaction notes

### Starting a workflow

Submitting creates the workflow immediately, clears duplicate submission affordances, adds the user message, and inserts a Router step in active state. If clarification is required, the assistant asks one question and no downstream step starts.

### Agent timeline

Steps appear only after a validated plan exists. A line connects sequential steps. Completed steps use success styling; active uses brand styling and motion; pending is neutral; failed is error. Selecting a completed step may reveal sources and structured outputs, never private reasoning.

### Source references

Document-grounded claims display a compact source chip or source row with document name and page/section. Activating it opens a side panel or signed file link at the closest available location. General knowledge is labeled separately.

### Approval

Approve and Reject stay in the artifact header on desktop. Approve opens confirmation only when required business information is missing or the artifact has changed since last review. Reject requests an optional short reason. Status update is optimistic only after the server accepts the mutation.

### Quotation editing

MVP can support review-first read-only output; if inline editing is enabled, modifying quantity, price, discount, or tax triggers immediate deterministic recomputation and marks the artifact “Edited after generation.”

### Email draft

The email tab shows recipient, subject, body, tone, and a persistent “Draft—not sent” notice. Copy is allowed. No Send control appears in the MVP.

### Document processing

Upload creates a Pending row immediately. Status changes to Processing and then Ready or Failed. The user may navigate away. Duplicate file names are permitted because storage paths use UUIDs; the UI can warn on matching names.

### Destructive actions

Deletion uses a confirmation dialog naming the entity. Document deletion explains that related source references may remain in historical workflow metadata but the file and active chunks will be removed.

### Motion

Use 120–180 ms ease-out for hover, focus, menu, and panel transitions. Use motion only to clarify state. No looping animation other than a small active spinner; reduced-motion removes non-essential transitions.

### Content style

Use direct verbs and specific objects: “Upload document,” “Create quotation,” “Approve draft,” and “Retry Knowledge Agent.” Avoid “Leverage,” “Unlock,” or anthropomorphic claims in operational UI. Marketing may call the agents a team, but product status remains factual.
