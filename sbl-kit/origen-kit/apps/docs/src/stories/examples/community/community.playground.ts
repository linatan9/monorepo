export const communityPlaygroundCode = `import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardHeader, CardTitle, Input, Progress, Tabs, TabsList, TabsTrigger, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, cn } from "@origen-kit/ui"

export function Pattern() {
  const SECTIONS = [
    {
      id: "rankings",
      label: "Rankings",
      icon: Trophy,
      accentFrom: "var(--accent-community-rankings-from)",
      accentTo: "var(--accent-community-rankings-to)",
      accentBorder: "var(--accent-community-rankings-border)",
    },
    {
      id: "benchmarks",
      label: "Benchmarks",
      icon: BarChart3,
      accentFrom: "var(--accent-community-benchmarks-from)",
      accentTo: "var(--accent-community-benchmarks-to)",
      accentBorder: "var(--accent-community-benchmarks-border)",
    },
    {
      id: "processing",
      label: "Processing Times",
      icon: ShieldCheck,
      accentFrom: "var(--accent-community-processing-from)",
      accentTo: "var(--accent-community-processing-to)",
      accentBorder: "var(--accent-community-processing-border)",
    },
    {
      id: "events",
      label: "Events",
      icon: CalendarDays,
      accentFrom: "var(--accent-community-events-from)",
      accentTo: "var(--accent-community-events-to)",
      accentBorder: "var(--accent-community-events-border)",
    },
  ]

  function AccentIcon({ icon: Icon, fromVar, toVar, className }) {
    return (
      <div
        className={cn(
          "rounded-xl flex items-center justify-center text-white",
          "bg-gradient-to-br",
          className
        )}
        style={{
          backgroundImage: "linear-gradient(135deg, hsl(" + fromVar + "), hsl(" + toVar + "))",
        }}
      >
        <Icon className="h-5 w-5" />
      </div>
    )
  }

  function TopNavCard({ section, active, onSelect }) {
    const activeRing = "ring-2 ring-[hsl(var(--brand-from))]/15"

    return (
      <Card
        className={cn(
          "shadow-none transition-colors",
          active ? cn("border-2", activeRing) : "border border-border hover:border-border/80"
        )}
        style={
          active
            ? {
                borderColor: "hsl(" + section.accentBorder + ")",
              }
            : undefined
        }
      >
        <button
          type="button"
          onClick={() => onSelect(section.id)}
          className={cn(
            "w-full text-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          )}
          aria-pressed={active}
        >
          <CardContent className="py-5 flex flex-col items-center justify-center gap-2">
            <div className="h-10 w-10 rounded-xl flex items-center justify-center">
              <AccentIcon
                icon={section.icon}
                fromVar={section.accentFrom}
                toVar={section.accentTo}
                className="h-10 w-10"
              />
            </div>
            <p className="text-xs font-semibold text-foreground">{section.label}</p>
          </CardContent>
        </button>
      </Card>
    )
  }

  const RANKINGS_TEAM = [
    { name: "You", funded: 24, volume: "$4,500,000", rank: 1, highlight: true },
    { name: "Alex Thompson", funded: 18, volume: "$3,200,000", rank: 2 },
    { name: "Maria Garcia", funded: 16, volume: "$2,950,000", rank: 3 },
    { name: "Robert Lee", funded: 12, volume: "$2,100,000", rank: 4 },
    { name: "Emily Davis", funded: 9, volume: "$1,600,000", rank: 5 },
  ]

  const RANKINGS_ECOSYSTEM = [
    { name: "Summit Lending Partners", funded: 310, volume: "$68,200,000", rank: 1, highlight: true },
    { name: "Northshore Capital", funded: 284, volume: "$61,900,000", rank: 2 },
    { name: "Beacon Financial Group", funded: 261, volume: "$57,250,000", rank: 3 },
    { name: "Westbrook Advisors", funded: 242, volume: "$53,180,000", rank: 4 },
    { name: "Pinecrest Brokerage", funded: 219, volume: "$49,600,000", rank: 5 },
  ]

  function PartnerRankings() {
    const [scope, setScope] = React.useState("team")
    const [query, setQuery] = React.useState("")
    const data = scope === "team" ? RANKINGS_TEAM : RANKINGS_ECOSYSTEM
    const filtered = React.useMemo(() => {
      const q = query.trim().toLowerCase()
      if (!q) return data
      return data.filter((row) => row.name.toLowerCase().includes(q))
    }, [data, query])

    return (
      <Card className="shadow-none border border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <AccentIcon
              icon={Trophy}
              fromVar="var(--accent-community-rankings-from)"
              toVar="var(--accent-community-rankings-to)"
              className="h-8 w-8"
            />
            <CardTitle className="text-base font-semibold">Partner Rankings</CardTitle>
          </div>

          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <Tabs value={scope} onValueChange={(v) => setScope(v)} className="w-full lg:w-auto">
              <TabsList className="w-full lg:w-auto">
                <TabsTrigger className="flex-1 lg:flex-none" value="team">
                  Team Rankings
                </TabsTrigger>
                <TabsTrigger className="flex-1 lg:flex-none" value="ecosystem">
                  Top Partners Ecosystem
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative w-full lg:max-w-sm">
              <Input
                placeholder="Search rankings…"
                className=""
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Partner</TableHead>
                  <TableHead className="text-right">Funded</TableHead>
                  <TableHead className="text-right">Volume</TableHead>
                  <TableHead className="text-right w-[80px]">Rank</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                      No partners found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((row) => {
                    const initial = row.name.trim().slice(0, 1).toUpperCase()
                    const isYou = scope === "team" && row.name === "You"
                    return (
                      <TableRow
                        key={scope + "-" + row.rank}
                        data-state={row.highlight ? "selected" : undefined}
                        className={cn(
                          row.highlight && "bg-accent/40 hover:bg-accent/50",
                          "cursor-default"
                        )}
                      >
                        <TableCell className="py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-muted text-foreground text-xs font-semibold">
                                {initial}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 min-w-0">
                                <p className="text-sm font-semibold truncate">{row.name}</p>
                                {isYou && (
                                  <Badge
                                    variant="secondary"
                                    className="rounded-full text-[10px] px-2 border border-border"
                                  >
                                    You
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {row.funded} funded · {row.volume}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">{row.funded}</TableCell>
                        <TableCell className="text-right font-medium tabular-nums">{row.volume}</TableCell>
                        <TableCell className="text-right font-semibold text-muted-foreground tabular-nums">
                          #{row.rank}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    )
  }

  const BENCHMARKS = [
    { label: "Avg Conversion Rate", industry: "58%", top: "85%", you: "67%", value: 67, tone: "benchmarks", summary: "Above Average" },
    { label: "Documentation Quality", industry: "72%", top: "95%", you: "78%", value: 78, tone: "benchmarks", summary: "Above Average" },
    { label: "Avg Time to Fund", industry: "5.8 days", top: "2.5 days", you: "4.2 days", value: 62, tone: "processing", summary: "Excellent Performance" },
    { label: "Client Satisfaction", industry: "4.2/5", top: "4.9/5", you: "4.6/5", value: 92, tone: "processing", summary: "Excellent Performance" },
  ]

  function MetricCard({ metric }) {
    const isBlue = metric.tone === "benchmarks"
    const barVar = isBlue ? "var(--accent-community-benchmarks-from)" : "var(--accent-community-processing-from)"
    const track = "bg-[hsl(" + barVar + ")]/15"
    const indicator = "[&>div]:bg-[hsl(" + barVar + ")]"

    return (
      <Card className="shadow-none border border-border">
        <CardContent className="p-4">
          <p className="text-xs font-semibold text-muted-foreground">{metric.label}</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <div>
              <p className="text-[10px] text-muted-foreground">Industry</p>
              <p className="text-sm font-semibold tabular-nums">{metric.industry}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">Top 10%</p>
              <p className="text-sm font-semibold tabular-nums">{metric.top}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-muted-foreground">You</p>
              <p className="text-sm font-semibold tabular-nums">{metric.you}</p>
            </div>
          </div>

          <div className="mt-3">
            <Progress value={metric.value} className={cn("h-2", track, indicator)} />
            <p className="mt-2 text-[11px] text-center text-muted-foreground">{metric.summary}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  function PerformanceBenchmarks() {
    return (
      <Card className="shadow-none border border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <AccentIcon
              icon={BarChart3}
              fromVar="var(--accent-community-benchmarks-from)"
              toVar="var(--accent-community-benchmarks-to)"
              className="h-8 w-8"
            />
            <CardTitle className="text-base font-semibold">Performance Benchmarks</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {BENCHMARKS.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const PROCESSING = [
    { label: "Brokers", role: "Brokers", yourAvg: "4.2 days", bestTime: "2.1d", industryAvg: "5.8d", highlight: true },
    { label: "Referrals", role: "Referrals", yourAvg: "5.1 days", bestTime: "3.2d", industryAvg: "6.8d" },
    { label: "Advisors", role: "Advisors", yourAvg: "3.8 days", bestTime: "1.8d", industryAvg: "5.2d" },
  ]

  function ProcessingTimes() {
    return (
      <Card className="shadow-none border border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <AccentIcon
              icon={Timer}
              fromVar="var(--accent-community-processing-from)"
              toVar="var(--accent-community-processing-to)"
              className="h-8 w-8"
            />
            <CardTitle className="text-base font-semibold">Processing Time Benchmarks by Partner Type</CardTitle>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PROCESSING.map((c) => {
              const border = c.highlight
                ? "border-[hsl(var(--brand-from))]/25 bg-accent/40"
                : "border-border"
              return (
                <Card key={c.role} className={cn("shadow-none border", border)}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div
                          className={cn(
                            "h-7 w-7 rounded-lg flex items-center justify-center",
                            "bg-[hsl(var(--accent-community-processing-from))]/10 text-[hsl(var(--accent-community-processing-foreground))]"
                          )}
                        >
                          <Users className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{c.label}</p>
                          <p className="text-[11px] text-muted-foreground">Your average</p>
                        </div>
                      </div>

                      {c.highlight && (
                        <Badge
                          variant="secondary"
                          className="rounded-full text-[10px] px-2 border border-[hsl(var(--brand-from))]/20 bg-[hsl(var(--brand-from))]/10 text-[hsl(var(--brand-from))]"
                        >
                          You
                        </Badge>
                      )}
                    </div>

                    <p className="mt-3 text-2xl font-bold tabular-nums">{c.yourAvg}</p>

                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="text-[10px] text-muted-foreground">Best Time</p>
                        <p className="font-semibold tabular-nums">{c.bestTime}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-muted-foreground">Industry Avg</p>
                        <p className="font-semibold tabular-nums">{c.industryAvg}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    )
  }

  const EVENTS = [
    {
      title: "Partner Success Summit 2026",
      tag: "In Person",
      tagTone: "rankings",
      description:
        "Annual gathering for top partners to share strategies, network, and learn about upcoming initiatives.",
      date: "February 14, 2026",
      time: "9:00 AM – 5:00 PM PST",
      location: "Los Angeles Convention Center",
      registered: 87,
      capacity: 150,
    },
    {
      title: "SBA 7(a) Loan Masterclass",
      tag: "Webinar",
      tagTone: "benchmarks",
      description:
        "Deep dive into SBA 7(a) loan structuring, documentation requirements, and approval best practices.",
      date: "January 27, 2026",
      time: "2:00 PM – 3:30 PM PST",
      location: "Virtual",
      registered: 342,
      capacity: 500,
    },
    {
      title: "Q1 Partner Strategy Session",
      tag: "Meeting",
      tagTone: "events",
      description:
        "Quarterly strategic planning session with leadership to discuss goals, feedback, and opportunities.",
      date: "February 4, 2026",
      time: "11:00 AM – 12:00 PM PST",
      location: "Virtual",
      registered: 69,
      capacity: 100,
    },
    {
      title: "New Product Launch: Equipment Financing",
      tag: "Product Launch",
      tagTone: "events",
      description:
        "Introduction to our new equipment financing product with special partner incentives and training.",
      date: "February 19, 2026",
      time: "1:00 PM – 2:00 PM PST",
      location: "Virtual",
      registered: 156,
      capacity: 300,
    },
  ]

  function toneToChipVars(tone) {
    switch (tone) {
      case "rankings":
        return {
          bg: "bg-[hsl(var(--accent-community-rankings-from))]/10",
          text: "text-[hsl(var(--accent-community-rankings-foreground))]",
          border: "border-[hsl(var(--accent-community-rankings-border))]",
        }
      case "benchmarks":
        return {
          bg: "bg-[hsl(var(--accent-community-benchmarks-from))]/10",
          text: "text-[hsl(var(--accent-community-benchmarks-foreground))]",
          border: "border-[hsl(var(--accent-community-benchmarks-border))]",
        }
      case "events":
      default:
        return {
          bg: "bg-[hsl(var(--accent-community-events-from))]/10",
          text: "text-[hsl(var(--accent-community-events-foreground))]",
          border: "border-[hsl(var(--accent-community-events-border))]",
        }
    }
  }

  function UpcomingEvents() {
    return (
      <Card className="shadow-none border border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <AccentIcon
              icon={CalendarDays}
              fromVar="var(--accent-community-events-from)"
              toVar="var(--accent-community-events-to)"
              className="h-8 w-8"
            />
            <CardTitle className="text-base font-semibold">Upcoming Partner Events</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {EVENTS.map((e) => {
            const pct = Math.round((e.registered / e.capacity) * 100)
            const chip = toneToChipVars(e.tagTone)
            return (
              <Card key={e.title} className="shadow-none border border-border">
                <CardContent className="p-4">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <p className="text-sm font-semibold truncate">{e.title}</p>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "rounded-full text-[10px] px-2 border",
                            chip.bg,
                            chip.text,
                            chip.border
                          )}
                        >
                          {e.tag}
                        </Badge>
                      </div>

                      <p className="mt-1 text-xs text-muted-foreground">{e.description}</p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {e.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {e.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {e.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-4 md:flex-col md:items-end md:min-w-[180px]">
                      <Button
                        size="sm"
                        className="h-8 px-3 text-xs text-white shadow-sm hover:brightness-95"
                        style={{
                          backgroundImage:
                            "linear-gradient(135deg, hsl(var(--accent-community-events-from)), hsl(var(--accent-community-events-to)))",
                        }}
                      >
                        Register
                      </Button>

                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-2">
                          <Progress
                            value={pct}
                            className={cn(
                              "h-2 w-28",
                              "bg-[hsl(var(--accent-community-events-from))]/15",
                              "[&>div]:bg-[hsl(var(--accent-community-events-from))]"
                            )}
                          />
                          <span className="text-[11px] text-muted-foreground tabular-nums">
                            {pct}%
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground tabular-nums">
                          {e.registered}/{e.capacity} registered
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </CardContent>
      </Card>
    )
  }

  function SectionBody({ active }) {
    switch (active) {
      case "rankings":
        return <PartnerRankings />
      case "benchmarks":
        return <PerformanceBenchmarks />
      case "processing":
        return <ProcessingTimes />
      case "events":
        return <UpcomingEvents />
      default:
        return null
    }
  }

  const [active, setActive] = React.useState("rankings")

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
            <p className="text-sm font-semibold leading-none">Community</p>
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

      <main className="p-6 space-y-8">
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}
        >
          {SECTIONS.map((s) => (
            <TopNavCard
              key={s.id}
              section={s}
              active={active === s.id}
              onSelect={setActive}
            />
          ))}
        </div>

        <SectionBody active={active} />
      </main>
    </div>
  )
}
`;
