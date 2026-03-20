import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Users,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Partner Portal",
  parameters: {
    docs: {
      description: {
        component:
          "A partner portal shell with sidebar navigation, top bar, and a dashboard work surface. Adapted from the prototype but using only Origen Kit primitives.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

type PortalModuleId =
  | "dashboard"
  | "applications"
  | "briefcase"
  | "learning"
  | "community";

const PORTAL_MODULES: {
  id: PortalModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "High-level view of pipeline, tasks, and commissions.",
  },
  {
    id: "applications",
    label: "Applications",
    icon: FileText,
    description: "Track active applications and their current stage.",
  },
  {
    id: "briefcase",
    label: "Document Briefcase",
    icon: FolderOpen,
    description: "Secure workspace for required documents and uploads.",
  },
  {
    id: "learning",
    label: "Learning",
    icon: GraduationCap,
    description: "On-demand training, product playbooks, and office hours.",
  },
  {
    id: "community",
    label: "Community",
    icon: Users,
    description: "Benchmarks, rankings, and partner events.",
  },
];

function PartnerPortalLayout() {
  const [active, setActive] = React.useState<PortalModuleId>("dashboard");

  const activeModule = PORTAL_MODULES.find((m) => m.id === active)!;

  return (
    <div className="bg-background border-border flex min-h-screen overflow-hidden rounded-xl border">
      {/* Sidebar */}
      <aside className="from-[hsl(var(--accent-sidebar-from, var(--accent-avatar-from)))] to-[hsl(var(--accent-sidebar-to, var(--accent-avatar-to)))] hidden w-64 flex-col bg-gradient-to-b text-white lg:flex">
        <div className="flex items-center gap-3 border-b border-white/15 px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-lg font-bold">
            L
          </div>
          <div>
            <p className="text-sm font-semibold">Lendistry</p>
            <p className="text-xs text-white/70">Partner Portal</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {PORTAL_MODULES.map((module) => {
            const Icon = module.icon;
            const isActive = active === module.id;
            return (
              <button
                key={module.id}
                type="button"
                onClick={() => setActive(module.id)}
                className={[
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-white hover:bg-white/10",
                ].join(" ")}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-medium">{module.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/15 px-4 py-4 text-xs">
          <div className="rounded-lg bg-white/10 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-white/70">
              Partner
            </p>
            <p className="truncate text-sm font-semibold">Harborview Capital</p>
          </div>
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-white/10"
          >
            <LogOutIcon className="h-3.5 w-3.5" />
            Sign out (demo)
          </button>
        </div>
      </aside>
      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="border-border bg-card/80 supports-[backdrop-filter]:bg-card/60 flex items-center justify-between border-b px-4 py-3 backdrop-blur lg:px-6">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <span className="border-border text-muted-foreground inline-flex h-9 w-9 items-center justify-center rounded-lg border text-xs">
                Nav
              </span>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">
                Partner Portal · Demo
              </p>
              <p className="text-sm font-semibold">{activeModule.label}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <MessageSquare className="h-4 w-4" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] text-[11px] font-bold text-white">
                HC
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Body */}
        <main className="flex-1 space-y-4 p-4 lg:space-y-6 lg:p-6">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-base font-semibold leading-tight">
                {activeModule.label}
              </h2>
              <p className="text-muted-foreground max-w-xl text-xs">
                {activeModule.description}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <Badge
                variant="outline"
                className="border-amber-300 bg-amber-50 text-amber-900"
              >
                <CheckCircle className="mr-1 h-3.5 w-3.5" />3 deals closing this
                week
              </Badge>
              <span className="text-muted-foreground hidden sm:inline">
                Data refreshed 3 min ago
              </span>
            </div>
          </div>

          <section className="grid gap-4 md:grid-cols-3">
            <Card className="border-border border-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Pipeline snapshot</CardTitle>
                <CardDescription className="text-xs">
                  Applications by stage for the last 30 days.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "In structuring", value: "12" },
                  { label: "In underwriting", value: "7" },
                  { label: "Closing", value: "3" },
                  { label: "Funded", value: "18" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className="inline-flex min-w-[2.5rem] items-center justify-end font-semibold tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border border-2 md:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Today&apos;s worklist</CardTitle>
                <CardDescription className="text-xs">
                  Keep partners moving by clearing the highest impact items.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    id: "APP-1048",
                    borrower: "Harborview Hospitality Group",
                    task: "Send closing docs for signature",
                    due: "Today · 4:30 PM",
                  },
                  {
                    id: "APP-1042",
                    borrower: "Greenline Logistics",
                    task: "Review updated financials",
                    due: "Today · 2:00 PM",
                  },
                  {
                    id: "APP-1037",
                    borrower: "Pioneer Dental Group",
                    task: "Follow up on third-party appraisal delay",
                    due: "Tomorrow",
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="border-border flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5 text-xs"
                  >
                    <div>
                      <p className="text-foreground font-semibold">
                        {item.borrower}
                      </p>
                      <p className="text-muted-foreground text-[11px]">
                        {item.id} · {item.task}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-muted-foreground text-[11px]">
                        {item.due}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-6 px-2 text-[11px]"
                      >
                        Open
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}

function LogOutIcon(props: { className?: string }) {
  return <ArrowRight {...props} />;
}

export const PartnerPortal: Story = {
  name: "Partner Portal Shell",
  parameters: {
    playgroundCode: `import React from "react"
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@origen-kit/ui"
import {
  ArrowRight,
  CheckCircle,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutGrid,
  MessageSquare,
  Users,
} from "lucide-react"

export function Pattern() {
  const PORTAL_MODULES = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutGrid,
      description: "High-level view of pipeline, tasks, and commissions.",
    },
    {
      id: "applications",
      label: "Applications",
      icon: FileText,
      description: "Track active applications and their current stage.",
    },
    {
      id: "briefcase",
      label: "Document Briefcase",
      icon: FolderOpen,
      description: "Secure workspace for required documents and uploads.",
    },
    {
      id: "learning",
      label: "Learning",
      icon: GraduationCap,
      description: "On-demand training, product playbooks, and office hours.",
    },
    {
      id: "community",
      label: "Community",
      icon: Users,
      description: "Benchmarks, rankings, and partner events.",
    },
  ] as const

  function LogOutIcon(props: { className?: string }) {
    return <ArrowRight {...props} />
  }

  const [active, setActive] = React.useState("dashboard")
  const activeModule = PORTAL_MODULES.find((m) => m.id === active)!

  return (
    <div className="min-h-screen bg-background flex rounded-xl border border-border overflow-hidden">
      <aside className="hidden lg:flex w-64 flex-col bg-gradient-to-b from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] text-white">
        <div className="px-6 py-5 border-b border-white/15 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-white/15 flex items-center justify-center text-lg font-bold">
            L
          </div>
          <div>
            <p className="text-sm font-semibold">Lendistry</p>
            <p className="text-xs text-white/70">Partner Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {PORTAL_MODULES.map((module) => {
            const Icon = module.icon
            const isActive = active === module.id
            return (
              <button
                key={module.id}
                type="button"
                onClick={() => setActive(module.id)}
                className={[
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left",
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "hover:bg-white/10 text-white",
                ].join(" ")}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-medium">{module.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="px-4 py-4 border-t border-white/15 space-y-2 text-xs">
          <div className="rounded-lg bg-white/10 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-white/70">
              Partner
            </p>
            <p className="text-sm font-semibold truncate">Harborview Capital</p>
          </div>
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-white/10"
          >
            <LogOutIcon className="h-3.5 w-3.5" />
            Sign out (demo)
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="border-b border-border bg-card/80 backdrop-blur px-4 lg:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground text-xs">
                Nav
              </span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Partner Portal · Demo
              </p>
              <p className="text-sm font-semibold">
                {activeModule.label}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <MessageSquare className="h-4 w-4" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] text-[11px] font-bold text-white">
                HC
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 space-y-4 lg:space-y-6">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-base font-semibold leading-tight">
                {activeModule.label}
              </h2>
              <p className="text-xs text-muted-foreground max-w-xl">
                {activeModule.description}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Badge
                variant="outline"
                className="border-amber-300 bg-amber-50 text-amber-900"
              >
                <CheckCircle className="mr-1 h-3.5 w-3.5" />
                3 deals closing this week
              </Badge>
              <span className="hidden text-muted-foreground sm:inline">
                Data refreshed 3 min ago
              </span>
            </div>
          </div>

          <section className="grid gap-4 md:grid-cols-3">
            <Card className="border-2 border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">
                  Pipeline snapshot
                </CardTitle>
                <CardDescription className="text-xs">
                  Applications by stage for the last 30 days.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "In structuring", value: "12" },
                  { label: "In underwriting", value: "7" },
                  { label: "Closing", value: "3" },
                  { label: "Funded", value: "18" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-muted-foreground">
                      {row.label}
                    </span>
                    <span className="inline-flex min-w-[2.5rem] items-center justify-end font-semibold tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-2 border-border md:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">
                  Today&apos;s worklist
                </CardTitle>
                <CardDescription className="text-xs">
                  Keep partners moving by clearing the highest impact items.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    id: "APP-1048",
                    borrower: "Harborview Hospitality Group",
                    task: "Send closing docs for signature",
                    due: "Today · 4:30 PM",
                  },
                  {
                    id: "APP-1042",
                    borrower: "Greenline Logistics",
                    task: "Review updated financials",
                    due: "Today · 2:00 PM",
                  },
                  {
                    id: "APP-1037",
                    borrower: "Pioneer Dental Group",
                    task: "Follow up on third-party appraisal delay",
                    due: "Tomorrow",
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-border px-3 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {item.borrower}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {item.id} · {item.task}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[11px] text-muted-foreground">
                        {item.due}
                      </span>
                      <Button
                        variant="outline"
                        size="xs"
                        className="h-6 px-2 text-[11px]"
                      >
                        Open
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  )
}`,
  },
  render: () => <PartnerPortalLayout />,
};
