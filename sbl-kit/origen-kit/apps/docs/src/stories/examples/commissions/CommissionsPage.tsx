import type { LucideIcon } from "lucide-react";
import {
  DollarSign,
  TrendingUp,
  Award,
  ArrowUpRight,
  Bell,
  Mail,
  ChevronDown,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Badge,
  Avatar,
  AvatarFallback,
  cn,
} from "@origen-kit/ui";

// ─── Types ────────────────────────────────────────────────────────────────────

type AccentKey = "earned" | "applications" | "conversion";

const ACCENTS: Record<
  AccentKey,
  {
    cardBorder: string;
    iconWrap: string;
    valueText: string;
    subText?: string;
  }
> = {
  earned: {
    cardBorder: "border-[hsl(var(--accent-earned-border))]",
    iconWrap:
      "w-12 h-12 bg-gradient-to-br from-[hsl(var(--accent-earned-from))] to-[hsl(var(--accent-earned-to))] rounded-xl flex items-center justify-center",
    valueText: "text-[hsl(var(--accent-earned-foreground))]",
    subText: "text-[hsl(var(--accent-earned-foreground))]",
  },
  applications: {
    cardBorder: "border-[hsl(var(--accent-applications-border))]",
    iconWrap:
      "w-12 h-12 bg-gradient-to-br from-[hsl(var(--accent-applications-from))] to-[hsl(var(--accent-applications-to))] rounded-xl flex items-center justify-center",
    valueText: "text-[hsl(var(--accent-applications-foreground))]",
  },
  conversion: {
    cardBorder: "border-[hsl(var(--accent-conversion-border))]",
    iconWrap:
      "w-12 h-12 bg-gradient-to-br from-[hsl(var(--accent-conversion-from))] to-[hsl(var(--accent-conversion-to))] rounded-xl flex items-center justify-center",
    valueText: "text-[hsl(var(--accent-conversion-foreground))]",
  },
};

type Stat = {
  icon: LucideIcon;
  accent: AccentKey;
  value: string;
  label: string;
  sub: string;
  subIcon?: LucideIcon;
};

// ─── Mock data ────────────────────────────────────────────────────────────────

const STATS: Stat[] = [
  {
    icon: DollarSign,
    accent: "earned",
    value: "$64,600",
    label: "Total Earned (YTD)",
    sub: "From 8 funded loans",
    subIcon: ArrowUpRight,
  },
  {
    icon: TrendingUp,
    accent: "applications",
    value: "40",
    label: "Applications Submitted",
    sub: "8 funded",
  },
  {
    icon: Award,
    accent: "conversion",
    value: "20%",
    label: "Conversion Rate",
    sub: "Below 35% target",
  },
];

const HISTORY = [
  {
    period: "January 2026",
    applications: 40,
    funded: 8,
    amount: "$64,600",
    status: "Pending" as const,
  },
  {
    period: "December 2025",
    applications: 15,
    funded: 3,
    amount: "$12,000",
    status: "Paid" as const,
  },
  {
    period: "November 2025",
    applications: 10,
    funded: 2,
    amount: "$9,500",
    status: "Paid" as const,
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: "Paid" | "Pending" }) {
  const isPaid = status === "Paid";
  return (
    <Badge
      variant="secondary"
      className={cn(
        "rounded-full border px-2 py-0.5 text-[11px] font-medium",
        isPaid
          ? "border-green-200 bg-green-100 text-green-700"
          : "border-amber-200 bg-amber-100 text-amber-700",
      )}
    >
      {status}
    </Badge>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function CommissionsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Top bar */}
      <header className="border-border bg-background flex items-center justify-between border-b px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div>
            <p className="text-sm font-semibold leading-none">Commissions</p>
            <p className="text-muted-foreground mt-0.5 text-xs">
              Welcome back, Partner from
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            aria-label="Messages"
          >
            <Mail className="h-5 w-5" />
          </button>

          <div className="relative inline-flex">
            <button
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
            </button>
            {/* Badge anchored to the icon's top-right corner */}
            <span className="bg-destructive text-destructive-foreground pointer-events-none absolute right-0 top-0 flex h-4 min-w-4 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full px-1 text-[10px] font-medium">
              2
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="flex items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] text-sm font-bold text-white">
                P
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="text-muted-foreground h-4 w-4" />
          </div>
        </div>
      </header>
      {/* Page content */}
      <main className="p-6">
        {/* KPI cards — always 3 columns */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            const SubIcon = stat.subIcon;
            const accent = ACCENTS[stat.accent];
            return (
              <Card
                key={stat.label}
                className={cn(
                  "bg-card text-card-foreground border shadow-none",
                  "border-2",
                  accent.cardBorder,
                )}
              >
                <CardContent className="pb-5 pt-5">
                  <div className={cn("mb-3", accent.iconWrap)}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <p
                    className={cn(
                      "text-3xl font-bold tabular-nums",
                      accent.valueText,
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-sm">
                    {stat.label}
                  </p>

                  <div
                    className={cn(
                      "text-muted-foreground mt-1 flex items-center gap-0.5 text-xs",
                    )}
                  >
                    {SubIcon && <SubIcon className="h-3 w-3 shrink-0" />}
                    <span className={cn(accent.subText)}>{stat.sub}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Commission history — outer card with inner cards per row */}
        <Card className="border-border mt-6 border shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Commission History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {HISTORY.map((row) => (
              <Card
                key={row.period}
                className="border-border border shadow-none"
              >
                <CardContent className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-semibold">{row.period}</p>
                    <p className="text-muted-foreground mt-0.5 text-xs">
                      {row.applications} applications&nbsp;·&nbsp;{row.funded}{" "}
                      funded
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold tabular-nums">
                      {row.amount}
                    </span>
                    <StatusBadge status={row.status} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
