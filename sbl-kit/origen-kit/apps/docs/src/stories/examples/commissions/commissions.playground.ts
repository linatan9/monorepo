export const commissionsPlaygroundCode = `import { Avatar, AvatarFallback, Badge, Card, CardContent, CardHeader, CardTitle, cn } from "@origen-kit/ui"

export function Pattern() {
  const ACCENTS = {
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
  }

  const STATS = [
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
  ]

  const HISTORY = [
    { period: "January 2026", applications: 40, funded: 8, amount: "$64,600", status: "Pending" },
    { period: "December 2025", applications: 15, funded: 3, amount: "$12,000", status: "Paid" },
    { period: "November 2025", applications: 10, funded: 2, amount: "$9,500", status: "Paid" },
  ]

  function StatusBadge({ status }) {
    const isPaid = status === "Paid"
    return (
      <Badge
        variant="secondary"
        className={cn(
          "rounded-full px-2 py-0.5 text-[11px] font-medium border",
          isPaid
            ? "bg-green-100 text-green-700 border-green-200"
            : "bg-amber-100 text-amber-700 border-amber-200"
        )}
      >
        {status}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b border-border bg-background px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md p-1"
            aria-label="Close"
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
          <div>
            <p className="text-sm font-semibold leading-none">Commissions</p>
            <p className="text-xs text-muted-foreground mt-0.5">Welcome back, Partner from</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md p-1"
            aria-label="Messages"
            type="button"
          >
            <Mail className="h-5 w-5" />
          </button>

          <div className="relative inline-flex">
            <button
              className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md p-1"
              aria-label="Notifications"
              type="button"
            >
              <Bell className="h-5 w-5" />
            </button>
            <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 h-4 min-w-4 px-1 text-[10px] flex items-center justify-center rounded-full bg-destructive text-destructive-foreground pointer-events-none font-medium">
              2
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] rounded-full flex items-center justify-center text-white font-bold text-sm">
                P
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </header>

      <main className="p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STATS.map((stat) => {
            const Icon = stat.icon
            const SubIcon = stat.subIcon
            const accent = ACCENTS[stat.accent]
            return (
              <Card
                key={stat.label}
                className={cn(
                  "shadow-none border bg-card text-card-foreground",
                  "border-2",
                  accent.cardBorder
                )}
              >
                <CardContent className="pt-5 pb-5">
                  <div className={cn("mb-3", accent.iconWrap)}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <p className={cn("text-3xl font-bold tabular-nums", accent.valueText)}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>

                  <div className={cn("flex items-center gap-0.5 mt-1 text-xs text-muted-foreground")}>
                    {SubIcon ? <SubIcon className="h-3 w-3 shrink-0" /> : null}
                    <span className={cn(accent.subText)}>{stat.sub}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="mt-6 shadow-none border border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Commission History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {HISTORY.map((row) => (
              <Card key={row.period} className="shadow-none border border-border">
                <CardContent className="flex items-center justify-between py-4 px-5">
                  <div>
                    <p className="text-sm font-semibold">{row.period}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {row.applications} applications&nbsp;·&nbsp;{row.funded} funded
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold tabular-nums">{row.amount}</span>
                    <StatusBadge status={row.status} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
`;
