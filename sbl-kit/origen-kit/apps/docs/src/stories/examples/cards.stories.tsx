import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Target,
  TrendingUp,
  Upload,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
} from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Cards",
  parameters: {
    docs: {
      description: {
        component:
          "20 real-world card patterns from the lending platform, built with Card, Button, and Lucide icons.",
      },
    },
  },
};

export default meta;
type Story = StoryObj;

/* ═══════════════════════════════════════════════
   1. Stat Card
   ═══════════════════════════════════════════════ */
export const StatCard: Story = {
  name: "1 – Stat Card",
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"

export function Pattern() {
  const stats = [
    { label: "Applications", value: "40", subtext: "Total", Icon: FileText, grad: { background: "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))" } },
    { label: "In Progress", value: "9", subtext: "Active", Icon: Activity, grad: { background: "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))" } },
    { label: "Approved", value: "8", subtext: "Pending", Icon: CheckCircle, grad: { background: "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))" } },
    { label: "Funded", value: "8", subtext: "Complete", Icon: TrendingUp, grad: { background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" } },
    { label: "Commissions", value: "$32.4K", subtext: "Earned", Icon: DollarSign, grad: { background: "linear-gradient(135deg, hsl(var(--accent-commission-from)), hsl(var(--accent-commission-to)))" } },
  ]
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "1rem" }}>
      {stats.map((s, i) => (
        <Card key={i} className="cursor-pointer border-2 border-border hover:border-primary/30 transition-all hover:shadow-lg">
          <CardContent className="p-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-2" style={s.grad}>
              <s.Icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-xs text-muted-foreground">{s.subtext}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}`,
  },
  render: () => {
    const stats = [
      {
        label: "Applications",
        value: "40",
        subtext: "Total",
        Icon: FileText,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))",
        },
      },
      {
        label: "In Progress",
        value: "9",
        subtext: "Active",
        Icon: Activity,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))",
        },
      },
      {
        label: "Approved",
        value: "8",
        subtext: "Pending",
        Icon: CheckCircle,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))",
        },
      },
      {
        label: "Funded",
        value: "8",
        subtext: "Complete",
        Icon: TrendingUp,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
        },
      },
      {
        label: "Commissions",
        value: "$32.4K",
        subtext: "Earned",
        Icon: DollarSign,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-commission-from)), hsl(var(--accent-commission-to)))",
        },
      },
    ];
    return (
      <div
        className="grid grid-cols-5"
        style={{
          gap: "1rem",
        }}
      >
        {stats.map((s, i) => (
          <Card
            key={i}
            className="border-border hover:border-primary/30 cursor-pointer border-2 transition-all hover:shadow-lg"
          >
            <CardContent className="p-4">
              <div
                className="mb-2 flex h-10 w-10 flex-row items-center justify-center rounded-lg"
                style={s.grad}
              >
                <s.Icon className="h-5 w-5 text-white" />
              </div>
              <p className="text-foreground text-2xl font-bold">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
              <p className="text-muted-foreground text-xs">{s.subtext}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   2. Application Row Card
   ═══════════════════════════════════════════════ */
export const ApplicationRowCard: Story = {
  name: "2 – Application Row",
  parameters: {
    playgroundCode: `import { Card, CardContent, Button } from "@origen-kit/ui"

export function Pattern() {
  const statusStyle = { backgroundColor: "hsl(var(--accent-conversion-from) / 0.1)", color: "hsl(var(--accent-conversion-foreground))", borderColor: "hsl(var(--accent-conversion-border))" }
  return (
    <Card className="border-2 border-border hover:border-primary/30 transition-all">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-bold text-foreground">ABC Corporation</h3>
              <span className="px-3 py-1 rounded-full text-xs font-bold border-2 flex items-center gap-1" style={statusStyle}>
                <Clock className="w-3 h-3" /> Under Review
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1rem" }} className="mb-3">
              <div><p className="text-xs text-muted-foreground">Application ID</p><p className="text-sm font-semibold text-foreground">APP-2024-001</p></div>
              <div><p className="text-xs text-muted-foreground">Loan Amount</p><p className="text-sm font-semibold text-foreground">$250,000</p></div>
              <div><p className="text-xs text-muted-foreground">Product</p><p className="text-sm font-semibold text-foreground">SBA 7(a)</p></div>
            </div>
            <p className="text-xs text-muted-foreground mb-2">Last updated: 2026-01-19</p>
            <div className="px-3 py-1 rounded-lg border-2 inline-flex items-center gap-2" style={{ backgroundColor: "hsl(var(--color-muted))", borderColor: "hsl(var(--color-border))" }}>
              <DollarSign className="w-4 h-4" /><span className="text-sm font-bold">$5,000</span><span className="text-xs font-semibold text-muted-foreground">Est. Commission</span>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <Button variant="outline" size="sm"><Eye className="w-4 h-4 mr-2" />View</Button>
            <Button variant="outline" size="sm"><MessageSquare className="w-4 h-4 mr-2" />Message</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const statusStyle = {
      backgroundColor: "hsl(var(--accent-conversion-from) / 0.1)",
      color: "hsl(var(--accent-conversion-foreground))",
      borderColor: "hsl(var(--accent-conversion-border))",
    };
    return (
      <Card className="border-border hover:border-primary/30 border-2 transition-all">
        <CardContent className="p-6">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-1 flex-row">
              <div className="mb-2 flex flex-row items-center gap-3">
                <h3 className="text-foreground text-lg font-bold">
                  ABC Corporation
                </h3>
                <span
                  className="flex items-center gap-1 rounded-full border-2 px-3 py-1 text-xs font-bold"
                  style={statusStyle}
                >
                  <Clock className="h-3 w-3" /> Under Review
                </span>
              </div>
              <div
                className="mb-3 grid grid-cols-3"
                style={{
                  gap: "1rem",
                }}
              >
                <div>
                  <p className="text-muted-foreground text-xs">
                    Application ID
                  </p>
                  <p className="text-foreground text-sm font-semibold">
                    APP-2024-001
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Loan Amount</p>
                  <p className="text-foreground text-sm font-semibold">
                    $250,000
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Product</p>
                  <p className="text-foreground text-sm font-semibold">
                    SBA 7(a)
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mb-2 text-xs">
                Last updated: 2026-01-19
              </p>
              <div
                className="flex inline-flex flex-row items-center gap-2 rounded-lg border-2 px-3 py-1"
                style={{
                  backgroundColor: "hsl(var(--color-muted))",
                  borderColor: "hsl(var(--color-border))",
                }}
              >
                <DollarSign className="h-4 w-4" />
                <span className="text-sm font-bold">$5,000</span>
                <span className="text-muted-foreground text-xs font-semibold">
                  Est. Commission
                </span>
              </div>
            </div>
            <div className="ml-4 flex flex-row items-center gap-2">
              <Button variant="outline" size="sm">
                <Eye className="mr-2 h-4 w-4" />
                View
              </Button>
              <Button variant="outline" size="sm">
                <MessageSquare className="mr-2 h-4 w-4" />
                Message
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="mr-2 h-4 w-4" />
                Documents
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   3. Client Contact Card
   ═══════════════════════════════════════════════ */
export const ClientContactCard: Story = {
  name: "3 – Client Contact",
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"

export function Pattern() {
  const avatarStyle = { background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }
  const clients = [
    { name: "ABC Corporation", contact: "John Smith", phone: "(555) 123-4567", email: "john@abc.com", applications: 2 },
    { name: "XYZ Restaurant Group", contact: "Maria Garcia", phone: "(555) 234-5678", email: "maria@xyz.com", applications: 1 },
  ]
  return (
    <div className="space-y-3">
      {clients.map((c, i) => (
        <div key={i} className="p-4 bg-card rounded-lg border-2 border-border hover:border-primary/30 transition-all">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold" style={avatarStyle}>{c.name[0]}</div>
              <div>
                <h3 className="font-bold text-foreground">{c.name}</h3>
                <p className="text-sm text-muted-foreground">{c.contact}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{c.phone}</span>
                  <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{c.email}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Applications</p>
              <p className="text-2xl font-bold" style={{ color: "hsl(var(--accent-avatar-from))" }}>{c.applications}</p>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold mt-2 inline-block">Active</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => {
    const avatarStyle = {
      background:
        "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
    };
    const clients = [
      {
        name: "ABC Corporation",
        contact: "John Smith",
        phone: "(555) 123-4567",
        email: "john@abc.com",
        applications: 2,
      },
      {
        name: "XYZ Restaurant Group",
        contact: "Maria Garcia",
        phone: "(555) 234-5678",
        email: "maria@xyz.com",
        applications: 1,
      },
    ];
    return (
      <div className="space-y-3">
        {clients.map((c, i) => (
          <div
            key={i}
            className="bg-card border-border hover:border-primary/30 rounded-lg border-2 p-4 transition-all"
          >
            <div className="flex flex-row items-start justify-between">
              <div className="flex flex-row items-start gap-3">
                <div
                  className="flex h-12 w-12 flex-row items-center justify-center rounded-lg font-bold text-white"
                  style={avatarStyle}
                >
                  {c.name[0]}
                </div>
                <div>
                  <h3 className="text-foreground font-bold">{c.name}</h3>
                  <p className="text-muted-foreground text-sm">{c.contact}</p>
                  <div className="text-muted-foreground mt-2 flex flex-row items-center gap-4 text-xs">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {c.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {c.email}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground text-sm">Applications</p>
                <p
                  className="text-2xl font-bold"
                  style={{ color: "hsl(var(--accent-avatar-from))" }}
                >
                  {c.applications}
                </p>
                <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700">
                  Active
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   4. Commission Summary Cards
   ═══════════════════════════════════════════════ */
export const CommissionSummaryCard: Story = {
  name: "4 – Commission Summary",
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"

export function Pattern() {
  const cards = [
    { label: "Total Earned (YTD)", value: "$32,400", sub: "From 8 funded loans", Icon: DollarSign, grad: { background: "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))" }, border: "hsl(var(--accent-earned-border))" },
    { label: "Applications Submitted", value: "40", sub: "8 funded", Icon: TrendingUp, grad: { background: "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))" }, border: "hsl(var(--accent-applications-border))" },
    { label: "Conversion Rate", value: "20%", sub: "Below 35% target", Icon: Target, grad: { background: "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))" }, border: "hsl(var(--accent-conversion-border))" },
  ]
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1rem" }}>
      {cards.map((c, i) => (
        <Card key={i} className="border-2" style={{ borderColor: c.border }}>
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={c.grad}><c.Icon className="w-6 h-6 text-white" /></div>
            <p className="text-3xl font-bold text-foreground mb-1">{c.value}</p>
            <p className="text-sm text-muted-foreground">{c.label}</p>
            <p className="text-xs text-muted-foreground mt-2">{c.sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}`,
  },
  render: () => {
    const cards = [
      {
        label: "Total Earned (YTD)",
        value: "$32,400",
        sub: "From 8 funded loans",
        Icon: DollarSign,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))",
        },
        border: "hsl(var(--accent-earned-border))",
      },
      {
        label: "Applications Submitted",
        value: "40",
        sub: "8 funded",
        Icon: TrendingUp,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))",
        },
        border: "hsl(var(--accent-applications-border))",
      },
      {
        label: "Conversion Rate",
        value: "20%",
        sub: "Below 35% target",
        Icon: Target,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))",
        },
        border: "hsl(var(--accent-conversion-border))",
      },
    ];
    return (
      <div
        className="grid grid-cols-3"
        style={{
          gap: "1rem",
        }}
      >
        {cards.map((c, i) => (
          <Card key={i} className="border-2" style={{ borderColor: c.border }}>
            <CardContent className="p-6">
              <div
                className="mb-3 flex h-12 w-12 flex-row items-center justify-center rounded-xl"
                style={c.grad}
              >
                <c.Icon className="h-6 w-6 text-white" />
              </div>
              <p className="text-foreground mb-1 text-3xl font-bold">
                {c.value}
              </p>
              <p className="text-muted-foreground text-sm">{c.label}</p>
              <p className="text-muted-foreground mt-2 text-xs">{c.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   5. Partner Organization Card
   ═══════════════════════════════════════════════ */
export const PartnerOrgCard: Story = {
  name: "5 – Partner Organization",
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"

export function Pattern() {
  const avatarStyle = { background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }
  return (
    <Card className="border-2 border-border hover:border-primary/30 transition-all" style={{ maxWidth: 400 }}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl" style={avatarStyle}>C</div>
            <div>
              <h3 className="font-bold text-foreground">Capital Finance Group</h3>
              <p className="text-sm text-muted-foreground">PTR-2024-001</p>
            </div>
          </div>
          <CheckCircle className="w-5 h-5" style={{ color: "hsl(var(--accent-earned-from))" }} />
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between"><span className="text-muted-foreground">Type:</span><span className="font-semibold text-foreground">Broker</span></div>
          <div className="flex items-center justify-between"><span className="text-muted-foreground">Contact:</span><span className="font-semibold text-foreground">Sarah Mitchell</span></div>
          <div className="flex items-center justify-between"><span className="text-muted-foreground">Commission:</span><span className="font-semibold text-foreground">2.5%</span></div>
        </div>
        <div className="mt-4 pt-4 border-t border-border"><p className="text-xs text-muted-foreground">sarah@capitalfin.com</p></div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const avatarStyle = {
      background:
        "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
    };
    const partners = [
      {
        name: "Capital Finance Group",
        id: "PTR-2024-001",
        type: "Broker",
        contact: "Sarah Mitchell",
        commission: 2.5,
        email: "sarah@capitalfin.com",
      },
      {
        name: "Metro Lending Partners",
        id: "PTR-2024-002",
        type: "Referral",
        contact: "James Wilson",
        commission: 1.5,
        email: "james@metrolending.com",
      },
    ];
    return (
      <div
        className="grid grid-cols-2"
        style={{
          gap: "1rem",
        }}
      >
        {partners.map((p, i) => (
          <Card
            key={i}
            className="border-border hover:border-primary/30 border-2 transition-all"
          >
            <CardContent className="p-6">
              <div className="mb-4 flex flex-row items-start justify-between">
                <div className="flex flex-row items-start gap-3">
                  <div
                    className="flex h-12 w-12 flex-row items-center justify-center rounded-lg text-xl font-bold text-white"
                    style={avatarStyle}
                  >
                    {p.name[0]}
                  </div>
                  <div>
                    <h3 className="text-foreground font-bold">{p.name}</h3>
                    <p className="text-muted-foreground text-sm">{p.id}</p>
                  </div>
                </div>
                <CheckCircle
                  className="h-5 w-5"
                  style={{ color: "hsl(var(--accent-earned-from))" }}
                />
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex flex-row items-center justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="text-foreground font-semibold">
                    {p.type}
                  </span>
                </div>
                <div className="flex flex-row items-center justify-between">
                  <span className="text-muted-foreground">Contact:</span>
                  <span className="text-foreground font-semibold">
                    {p.contact}
                  </span>
                </div>
                <div className="flex flex-row items-center justify-between">
                  <span className="text-muted-foreground">Commission:</span>
                  <span className="text-foreground font-semibold">
                    {p.commission}%
                  </span>
                </div>
              </div>
              <div className="border-border mt-4 border-t pt-4">
                <p className="text-muted-foreground text-xs">{p.email}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   6. Action Item Priority Card
   ═══════════════════════════════════════════════ */
export const ActionItemCard: Story = {
  name: "6 – Action Item Priority",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const items = [
    { borrower: "ABC Corporation", description: "Documents pending review", daysLeft: 2, bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
    { borrower: "XYZ Restaurant", description: "Documents pending review", daysLeft: 3, bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-300" },
    { borrower: "123 Manufacturing", description: "Documents pending review", daysLeft: 4, bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-300" },
    { borrower: "Smith Tech", description: "Documents pending review", daysLeft: 6, bg: "bg-muted", text: "text-foreground", border: "border-border" },
  ]
  return (
    <Card className="border-2" style={{ borderColor: "hsl(var(--accent-applications-border))" }}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2"><AlertCircle className="w-5 h-5" style={{ color: "hsl(var(--accent-avatar-from))" }} />Action Items</CardTitle>
          <span className="px-3 py-1 rounded-full text-sm font-bold" style={{ backgroundColor: "rgb(254 226 226)", color: "rgb(185 28 28)" }}>{items.length}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0.75rem" }}>
          {items.map((item, i) => (
            <div key={i} className="p-4 rounded-lg border-2" style={{ backgroundColor: item.bg, color: item.text, borderColor: item.border }}>
              <p className="font-bold text-sm mb-1">{item.borrower}</p>
              <p className="text-xs mb-2">{item.description}</p>
              <span className="px-2 py-1 bg-card rounded text-xs font-bold">{item.daysLeft}d</span>
              <div className="mt-2"><Button size="sm" variant="outline" className="h-7 text-xs w-full">Take Action</Button></div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const items = [
      {
        borrower: "ABC Corporation",
        description: "Documents pending review",
        daysLeft: 2,
        bg: "bg-red-100",
        text: "text-red-700",
        border: "border-red-300",
      },
      {
        borrower: "XYZ Restaurant",
        description: "Documents pending review",
        daysLeft: 3,
        bg: "bg-orange-100",
        text: "text-orange-700",
        border: "border-orange-300",
      },
      {
        borrower: "123 Manufacturing",
        description: "Documents pending review",
        daysLeft: 4,
        bg: "bg-amber-100",
        text: "text-amber-700",
        border: "border-amber-300",
      },
      {
        borrower: "Smith Tech",
        description: "Documents pending review",
        daysLeft: 6,
        bg: "bg-muted",
        text: "text-foreground",
        border: "border-border",
      },
    ];
    return (
      <Card
        className="border-2"
        style={{ borderColor: "hsl(var(--accent-applications-border))" }}
      >
        <CardHeader>
          <div className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertCircle
                className="h-5 w-5"
                style={{ color: "hsl(var(--accent-avatar-from))" }}
              />
              Action Items
            </CardTitle>
            <span
              className="rounded-full px-3 py-1 text-sm font-bold"
              style={{
                backgroundColor: "rgb(254 226 226)",
                color: "rgb(185 28 28)",
              }}
            >
              {items.length}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div
            className="grid grid-cols-4"
            style={{
              gap: "0.75rem",
            }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                className="rounded-lg border-2 p-4"
                style={{
                  backgroundColor: item.bg,
                  color: item.text,
                  borderColor: item.border,
                }}
              >
                <p className="mb-1 text-sm font-bold">{item.borrower}</p>
                <p className="mb-2 text-xs">{item.description}</p>
                <span className="bg-card rounded px-2 py-1 text-xs font-bold">
                  {item.daysLeft}d
                </span>
                <div className="mt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 w-full text-xs"
                  >
                    Take Action
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <Button
            className="mt-4 w-full text-white"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
            }}
          >
            View All Action Items
          </Button>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   7. Tool / Feature Card
   ═══════════════════════════════════════════════ */
export const ToolFeatureCard: Story = {
  name: "7 – Tool / Feature",
  parameters: {
    playgroundCode: `import { Card, CardHeader, CardContent, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Card className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer" style={{ maxWidth: 320 }}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))" }}>
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground" />
        </div>
        <CardTitle className="mt-4">Approval Simulator</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Estimate approval likelihood and get insights before submitting applications</p>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const tools = [
      {
        title: "Approval Simulator",
        desc: "Estimate approval likelihood and get insights before submitting applications",
        Icon: TrendingUp,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))",
        },
      },
      {
        title: "Performance Analytics",
        desc: "View detailed metrics, funding rates, commissions, and conversion insights",
        Icon: Activity,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))",
        },
      },
      {
        title: "Team Management",
        desc: "Manage team members, roles, and group assignments",
        Icon: Users,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-commission-from)), hsl(var(--accent-commission-to)))",
        },
      },
    ];
    return (
      <div
        className="grid grid-cols-3"
        style={{
          gap: "1.5rem",
        }}
      >
        {tools.map((t, i) => (
          <Card
            key={i}
            className="border-border hover:border-primary/30 h-full cursor-pointer border-2 transition-all"
          >
            <CardHeader>
              <div className="flex flex-row items-center justify-between">
                <div
                  className="flex h-12 w-12 flex-row items-center justify-center rounded-lg"
                  style={t.grad}
                >
                  <t.Icon className="h-6 w-6 text-white" />
                </div>
                <ArrowRight className="text-muted-foreground h-5 w-5" />
              </div>
              <CardTitle className="mt-4">{t.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{t.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   8. Document Status Card
   ═══════════════════════════════════════════════ */
export const DocumentStatusCard: Story = {
  name: "8 – Document Status",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const docs = [
    { type: "Bank Statements", app: "APP-2024-001", uploaded: "2026-01-18", label: "Accepted", Icon: CheckCircle, bg: "bg-green-100", text: "text-green-700", border: "border-green-300" },
    { type: "Tax Returns 2023", app: "APP-2024-001", uploaded: "2026-01-19", label: "Under Review", Icon: Clock, bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
    { type: "P&L Statement", app: "APP-2024-002", uploaded: "2026-01-16", label: "Needs Resubmission", Icon: AlertCircle, bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
  ]
  return (
    <Card className="border-2" style={{ borderColor: "hsl(var(--accent-applications-border))" }}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Document Center</CardTitle>
          <Button className="text-white" style={{ background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }}><Upload className="w-4 h-4 mr-2" />Upload</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {docs.map((d, i) => (
            <div key={i} className="p-4 rounded-lg border-2" style={{ backgroundColor: d.bg, color: d.text, borderColor: d.border }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5" />
                  <div><p className="font-bold text-sm">{d.type}</p><p className="text-xs" style={{ color: "hsl(var(--color-muted-foreground))" }}>{d.app} - Uploaded {d.uploaded}</p></div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1" style={{ backgroundColor: d.bg, color: d.text, borderColor: d.border }}>
                  <d.Icon className="w-3 h-3" />{d.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const docs = [
      {
        type: "Bank Statements",
        app: "APP-2024-001",
        uploaded: "2026-01-18",
        label: "Accepted",
        Icon: CheckCircle,
        bg: "bg-green-100",
        text: "text-green-700",
        border: "border-green-300",
      },
      {
        type: "Tax Returns 2023",
        app: "APP-2024-001",
        uploaded: "2026-01-19",
        label: "Under Review",
        Icon: Clock,
        bg: "bg-blue-100",
        text: "text-blue-700",
        border: "border-blue-300",
      },
      {
        type: "Business License",
        app: "APP-2024-002",
        uploaded: "2026-01-17",
        label: "Accepted",
        Icon: CheckCircle,
        bg: "bg-green-100",
        text: "text-green-700",
        border: "border-green-300",
      },
      {
        type: "P&L Statement",
        app: "APP-2024-002",
        uploaded: "2026-01-16",
        label: "Needs Resubmission",
        Icon: AlertCircle,
        bg: "bg-red-100",
        text: "text-red-700",
        border: "border-red-300",
      },
    ];
    return (
      <Card
        className="border-2"
        style={{ borderColor: "hsl(var(--accent-applications-border))" }}
      >
        <CardHeader>
          <div className="flex flex-row items-center justify-between">
            <CardTitle>Document Center</CardTitle>
            <Button
              className="text-white"
              style={{
                background:
                  "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
              }}
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload Documents
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {docs.map((d, i) => (
              <div
                key={i}
                className="rounded-lg border-2 p-4"
                style={{
                  backgroundColor: d.bg,
                  color: d.text,
                  borderColor: d.border,
                }}
              >
                <div className="flex flex-row items-center justify-between">
                  <div className="flex flex-row items-center gap-3">
                    <FileText className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-bold">{d.type}</p>
                      <p
                        className="text-xs"
                        style={{ color: "hsl(var(--color-muted-foreground))" }}
                      >
                        {d.app} &bull; Uploaded {d.uploaded}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-row items-center gap-3">
                    <span
                      className="flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold"
                      style={{
                        backgroundColor: d.bg,
                        color: d.text,
                        borderColor: d.border,
                      }}
                    >
                      <d.Icon className="h-3 w-3" />
                      {d.label}
                    </span>
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   9. Notification Card
   ═══════════════════════════════════════════════ */
export const NotificationCard: Story = {
  name: "9 – Notification",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const notifications = [
    { title: "New message from Sarah Mitchell", message: "Great progress on those applications!", time: "2 hours ago", Icon: MessageSquare, iconColor: "hsl(var(--accent-applications-from))", read: false },
    { title: "Application Status Updated", message: "Your 3 applications have been moved to review stage", time: "1 day ago", Icon: CheckCircle, iconColor: "hsl(var(--accent-earned-from))", read: false },
    { title: "Action Required", message: "Please submit additional documents for #APP-2024-001", time: "2 days ago", Icon: AlertCircle, iconColor: "hsl(var(--accent-commission-from))", read: true },
    { title: "Support Team Response", message: "Your API integration issue has been resolved", time: "3 days ago", Icon: MessageSquare, iconColor: "hsl(var(--accent-applications-from))", read: true },
  ]
  return (
    <Card className="border-2 border-border" style={{ maxWidth: 420 }}>
      <CardHeader className="pb-3 border-b border-border">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2"><Bell className="w-5 h-5" style={{ color: "hsl(var(--accent-avatar-from))" }} />Notifications</CardTitle>
          <Button variant="ghost" size="sm" className="text-xs" style={{ color: "hsl(var(--accent-avatar-from))" }}>Mark all read</Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {notifications.map((n, i) => (
            <div key={i} className="p-4 hover:bg-muted transition-all" style={{ backgroundColor: n.read ? "hsl(var(--color-card))" : "hsl(var(--accent-applications-from) / 0.05)" }}>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--color-muted))" }}>
                  <n.Icon className="w-5 h-5" style={{ color: n.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const notifications = [
      {
        title: "New message from Sarah Mitchell",
        message: "Great progress on those applications!",
        time: "2 hours ago",
        Icon: MessageSquare,
        iconColor: "hsl(var(--accent-applications-from))",
        read: false,
      },
      {
        title: "Application Status Updated",
        message: "Your 3 applications have been moved to review stage",
        time: "1 day ago",
        Icon: CheckCircle,
        iconColor: "hsl(var(--accent-earned-from))",
        read: false,
      },
      {
        title: "Action Required",
        message: "Please submit additional documents for #APP-2024-001",
        time: "2 days ago",
        Icon: AlertCircle,
        iconColor: "hsl(var(--accent-commission-from))",
        read: true,
      },
      {
        title: "Support Team Response",
        message: "Your API integration issue has been resolved",
        time: "3 days ago",
        Icon: MessageSquare,
        iconColor: "hsl(var(--accent-applications-from))",
        read: true,
      },
    ];
    return (
      <Card className="border-border border-2" style={{ maxWidth: 420 }}>
        <CardHeader className="border-border border-b pb-3">
          <div className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell
                className="h-5 w-5"
                style={{ color: "hsl(var(--accent-avatar-from))" }}
              />
              Notifications
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs"
              style={{ color: "hsl(var(--accent-avatar-from))" }}
            >
              Mark all read
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-border divide-y">
            {notifications.map((n, i) => (
              <div
                key={i}
                className="hover:bg-muted p-4 transition-all"
                style={{
                  backgroundColor: n.read
                    ? "hsl(var(--color-card))"
                    : "hsl(var(--accent-applications-from) / 0.05)",
                }}
              >
                <div className="flex flex-row gap-3">
                  <div
                    className="flex h-10 w-10 flex-shrink-0 flex-row items-center justify-center rounded-lg"
                    style={{ backgroundColor: "hsl(var(--color-muted))" }}
                  >
                    <n.Icon
                      className="h-5 w-5"
                      style={{ color: n.iconColor }}
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-row">
                    <p className="text-foreground text-sm font-bold">
                      {n.title}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {n.message}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {n.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   10. Product Selector Card
   ═══════════════════════════════════════════════ */
export const ProductSelectorCard: Story = {
  name: "10 – Product Selector",
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"

export function Pattern() {
  const [selected, setSelected] = React.useState("")
  const types = [
    { id: "broker", label: "Loan Broker", desc: "Submit applications for multiple clients", Icon: Building2, grad: { background: "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))" } },
    { id: "referral", label: "Referral Partner", desc: "Refer clients and earn commissions", Icon: Users, grad: { background: "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))" } },
    { id: "advisor", label: "Financial Advisor", desc: "Provide financing solutions to clients", Icon: Target, grad: { background: "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))" } },
  ]
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1rem" }}>
      {types.map((t) => {
        const isActive = selected === t.id
        return (
          <Card key={t.id} className="border-2 cursor-pointer transition-all hover:shadow-lg" style={{ borderColor: isActive ? "hsl(var(--accent-applications-border))" : "hsl(var(--color-border))" }} onClick={() => setSelected(t.id)}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4" style={t.grad}><t.Icon className="w-8 h-8 text-white" /></div>
              <h3 className="font-bold text-lg text-foreground mb-2">{t.label}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
              {isActive && <div className="mt-4"><CheckCircle className="w-6 h-6 mx-auto" style={{ color: "hsl(var(--accent-avatar-from))" }} /></div>}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}`,
  },
  render: function ProductSelector() {
    const [selected, setSelected] = React.useState("");
    const types = [
      {
        id: "broker",
        label: "Loan Broker",
        desc: "Submit applications for multiple clients",
        Icon: Building2,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))",
        },
      },
      {
        id: "referral",
        label: "Referral Partner",
        desc: "Refer clients and earn commissions",
        Icon: Users,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))",
        },
      },
      {
        id: "advisor",
        label: "Financial Advisor",
        desc: "Provide financing solutions to clients",
        Icon: Target,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))",
        },
      },
    ];
    return (
      <div
        className="grid grid-cols-3"
        style={{
          gap: "1rem",
        }}
      >
        {types.map((t) => {
          const isActive = selected === t.id;
          return (
            <Card
              key={t.id}
              className={`cursor-pointer border-2 transition-all hover:shadow-lg ${isActive ? "shadow-lg" : ""}`}
              style={{
                borderColor: isActive
                  ? "hsl(var(--accent-applications-border))"
                  : "hsl(var(--color-border))",
              }}
              onClick={() => setSelected(t.id)}
            >
              <CardContent className="p-6 text-center">
                <div
                  className="mx-auto mb-4 flex h-16 w-16 flex-row items-center justify-center rounded-xl"
                  style={t.grad}
                >
                  <t.Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-foreground mb-2 text-lg font-bold">
                  {t.label}
                </h3>
                <p className="text-muted-foreground text-sm">{t.desc}</p>
                {isActive && (
                  <div className="mt-4">
                    <CheckCircle
                      className="mx-auto h-6 w-6"
                      style={{ color: "hsl(var(--accent-avatar-from))" }}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   11. Performance Summary Card
   ═══════════════════════════════════════════════ */
export const PerformanceSummaryCard: Story = {
  name: "11 – Performance Summary",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  const metrics = [
    { label: "Applications", value: "40", bg: "hsl(var(--accent-applications-from) / 0.06)", border: "hsl(var(--accent-applications-border))", textColor: "hsl(var(--accent-applications-foreground))" },
    { label: "In Progress", value: "9", bg: "hsl(var(--accent-conversion-from) / 0.06)", border: "hsl(var(--accent-conversion-border))", textColor: "hsl(var(--accent-conversion-foreground))" },
    { label: "Approved", value: "8", bg: "hsl(var(--accent-earned-from) / 0.06)", border: "hsl(var(--accent-earned-border))", textColor: "hsl(var(--accent-earned-foreground))" },
    { label: "Funded", value: "8", bg: "hsl(var(--accent-avatar-from) / 0.06)", border: "hsl(var(--accent-avatar-from) / 0.2)", textColor: "hsl(var(--accent-avatar-from))" },
    { label: "Commissions", value: "$32.4K", bg: "hsl(var(--accent-commission-from) / 0.06)", border: "hsl(var(--accent-commission-border))", textColor: "hsl(var(--accent-commission-foreground))" },
    { label: "Conversion", value: "20%", bg: "hsl(var(--accent-earned-from) / 0.06)", border: "hsl(var(--accent-earned-border))", textColor: "hsl(var(--accent-earned-foreground))" },
  ]
  return (
    <Card className="border-2" style={{ borderColor: "hsl(var(--accent-earned-border))" }}>
      <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5" style={{ color: "hsl(var(--accent-earned-from))" }} />Performance This Month</CardTitle></CardHeader>
      <CardContent>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "0.75rem" }}>
          {metrics.map((m, i) => (
            <div key={i} className="p-3 rounded-lg border" style={{ backgroundColor: m.bg, borderColor: m.border }}>
              <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
              <p className="text-2xl font-bold" style={{ color: m.textColor }}>{m.value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const metrics = [
      {
        label: "Applications",
        value: "40",
        bg: "hsl(var(--accent-applications-from) / 0.06)",
        border: "hsl(var(--accent-applications-border))",
        textColor: "hsl(var(--accent-applications-foreground))",
      },
      {
        label: "In Progress",
        value: "9",
        bg: "hsl(var(--accent-conversion-from) / 0.06)",
        border: "hsl(var(--accent-conversion-border))",
        textColor: "hsl(var(--accent-conversion-foreground))",
      },
      {
        label: "Approved",
        value: "8",
        bg: "hsl(var(--accent-earned-from) / 0.06)",
        border: "hsl(var(--accent-earned-border))",
        textColor: "hsl(var(--accent-earned-foreground))",
      },
      {
        label: "Funded",
        value: "8",
        bg: "hsl(var(--accent-avatar-from) / 0.06)",
        border: "hsl(var(--accent-avatar-from) / 0.2)",
        textColor: "hsl(var(--accent-avatar-from))",
      },
      {
        label: "Commissions",
        value: "$32.4K",
        bg: "hsl(var(--accent-commission-from) / 0.06)",
        border: "hsl(var(--accent-commission-border))",
        textColor: "hsl(var(--accent-commission-foreground))",
      },
      {
        label: "Conversion",
        value: "20%",
        bg: "hsl(var(--accent-earned-from) / 0.06)",
        border: "hsl(var(--accent-earned-border))",
        textColor: "hsl(var(--accent-earned-foreground))",
      },
    ];
    return (
      <Card
        className="border-2"
        style={{ borderColor: "hsl(var(--accent-earned-border))" }}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp
              className="h-5 w-5"
              style={{ color: "hsl(var(--accent-earned-from))" }}
            />
            Performance This Month
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="grid grid-cols-6"
            style={{
              gap: "0.75rem",
            }}
          >
            {metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-lg border p-3"
                style={{ backgroundColor: m.bg, borderColor: m.border }}
              >
                <p className="text-muted-foreground mb-1 text-xs">{m.label}</p>
                <p
                  className="text-2xl font-bold"
                  style={{ color: m.textColor }}
                >
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   12. Advisor Profile Card
   ═══════════════════════════════════════════════ */
export const AdvisorProfileCard: Story = {
  name: "12 – Advisor Profile",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const avatarStyle = { background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }
  return (
    <Card className="border border-border shadow-md">
      <CardHeader><CardTitle>Your Advisor</CardTitle></CardHeader>
      <CardContent>
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl" style={avatarStyle}>MC</div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Michael Chen</h3>
            <p className="text-muted-foreground">Senior Lending Specialist</p>
            <p className="text-sm text-muted-foreground mt-1">8+ years experience in SBA lending</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="text-white" style={{ background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }}><MessageSquare className="w-4 h-4 mr-2" />Message</Button>
          <Button size="sm" variant="outline"><Phone className="w-4 h-4 mr-2" />Call</Button>
          <Button size="sm" variant="outline"><Calendar className="w-4 h-4 mr-2" />Schedule</Button>
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => (
    <Card className="border-border border shadow-md" style={{ maxWidth: 520 }}>
      <CardHeader>
        <CardTitle>Your Advisor</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-row items-start gap-4">
          <div
            className="flex h-16 w-16 flex-row items-center justify-center rounded-xl text-xl font-bold text-white"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
            }}
          >
            MC
          </div>
          <div>
            <h3 className="text-foreground text-xl font-bold">Michael Chen</h3>
            <p className="text-muted-foreground">Senior Lending Specialist</p>
            <p className="text-muted-foreground mt-1 text-sm">
              8+ years experience in SBA lending
            </p>
          </div>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            size="sm"
            className="text-white"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
            }}
          >
            <MessageSquare className="mr-2 h-4 w-4" />
            Message
          </Button>
          <Button size="sm" variant="outline">
            <Phone className="mr-2 h-4 w-4" />
            Call
          </Button>
          <Button size="sm" variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule
          </Button>
        </div>
      </CardContent>
    </Card>
  ),
};

/* ═══════════════════════════════════════════════
   13. Commission History Card
   ═══════════════════════════════════════════════ */
export const CommissionHistoryCard: Story = {
  name: "13 – Commission History",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  const commissions = [
    { month: "January 2026", earned: "$8,400", applications: 12, funded: 4, status: "Pending" },
    { month: "December 2025", earned: "$12,000", applications: 15, funded: 3, status: "Paid" },
    { month: "November 2025", earned: "$9,500", applications: 10, funded: 2, status: "Paid" },
  ]
  return (
    <Card className="border-2 border-border">
      <CardHeader><CardTitle>Commission History</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-3">
          {commissions.map((c, i) => (
            <div key={i} className="p-4 bg-card rounded-lg border-2 border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">{c.month}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    <span>{c.applications} applications</span><span>-</span><span>{c.funded} funded</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-foreground">{c.earned}</p>
                  <span className="px-3 py-1 rounded-full text-xs font-bold" style={{
                    backgroundColor: c.status === "Paid" ? "rgb(209 250 229)" : "rgb(254 243 199)",
                    color: c.status === "Paid" ? "rgb(4 120 87)" : "rgb(180 83 9)",
                  }}>{c.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const commissions = [
      {
        month: "January 2026",
        earned: "$8,400",
        applications: 12,
        funded: 4,
        status: "Pending",
      },
      {
        month: "December 2025",
        earned: "$12,000",
        applications: 15,
        funded: 3,
        status: "Paid",
      },
      {
        month: "November 2025",
        earned: "$9,500",
        applications: 10,
        funded: 2,
        status: "Paid",
      },
    ];
    return (
      <Card className="border-border border-2">
        <CardHeader>
          <CardTitle>Commission History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {commissions.map((c, i) => (
              <div
                key={i}
                className="bg-card border-border rounded-lg border-2 p-4"
              >
                <div className="flex flex-row items-center justify-between">
                  <div>
                    <p className="text-foreground font-bold">{c.month}</p>
                    <div className="text-muted-foreground mt-1 flex flex-row items-center gap-4 text-sm">
                      <span>{c.applications} applications</span>
                      <span>&bull;</span>
                      <span>{c.funded} funded</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-foreground text-2xl font-bold">
                      {c.earned}
                    </p>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-bold"
                      style={{
                        backgroundColor:
                          c.status === "Paid"
                            ? "rgb(209 250 229)"
                            : "rgb(254 243 199)",
                        color:
                          c.status === "Paid"
                            ? "rgb(4 120 87)"
                            : "rgb(180 83 9)",
                      }}
                    >
                      {c.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   14. Pipeline Stage Card
   ═══════════════════════════════════════════════ */
export const PipelineStageCard: Story = {
  name: "14 – Pipeline Stage",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const stages = [
    { stage: "NEW", count: 5, apps: [{ name: "Green Energy LLC", amount: "$300,000" }] },
    { stage: "DOCUMENTS", count: 4, apps: [{ name: "Tech Solutions", amount: "$175,000" }] },
    { stage: "REVIEW", count: 3, apps: [{ name: "ABC Corp", amount: "$250,000" }] },
    { stage: "APPROVED", count: 2, apps: [{ name: "Bakery Delights", amount: "$120,000" }] },
    { stage: "FUNDED", count: 2, apps: [{ name: "Jones Real Estate", amount: "$800,000" }] },
  ]
  return (
    <Card className="border-2 border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Pipeline Overview</CardTitle>
          <Button size="sm" className="text-white" style={{ background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }}><Plus className="w-4 h-4 mr-2" />New Application</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "1rem" }}>
          {stages.map((s, i) => (
            <div key={i} className="space-y-3">
              <div className="text-center p-3 rounded-lg border-2" style={{ backgroundColor: "hsl(var(--color-muted))", borderColor: "hsl(var(--color-border))" }}>
                <p className="font-bold text-foreground">{s.stage}</p>
                <p className="text-2xl font-bold" style={{ color: "hsl(var(--accent-avatar-from))" }}>{s.count}</p>
              </div>
              {s.apps.map((app, j) => (
                <div key={j} className="p-3 bg-card rounded-lg border-2 border-border hover:border-primary/30 transition-all cursor-pointer">
                  <p className="font-bold text-sm text-foreground mb-1">{app.name}</p>
                  <p className="text-xs text-muted-foreground">{app.amount}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const stages = [
      {
        stage: "NEW",
        count: 5,
        apps: [{ name: "Green Energy LLC", amount: "$300,000" }],
      },
      {
        stage: "DOCUMENTS",
        count: 4,
        apps: [{ name: "Tech Solutions", amount: "$175,000" }],
      },
      {
        stage: "REVIEW",
        count: 3,
        apps: [{ name: "ABC Corp", amount: "$250,000" }],
      },
      {
        stage: "APPROVED",
        count: 2,
        apps: [{ name: "Bakery Delights", amount: "$120,000" }],
      },
      {
        stage: "FUNDED",
        count: 2,
        apps: [{ name: "Jones Real Estate", amount: "$800,000" }],
      },
    ];
    return (
      <Card className="border-border border-2">
        <CardHeader>
          <div className="flex flex-row items-center justify-between">
            <CardTitle>Pipeline Overview</CardTitle>
            <Button
              size="sm"
              className="text-white"
              style={{
                background:
                  "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              New Application
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div
            className="grid grid-cols-5"
            style={{
              gap: "1rem",
            }}
          >
            {stages.map((s, i) => (
              <div key={i} className="space-y-3">
                <div
                  className="rounded-lg border-2 p-3 text-center"
                  style={{
                    backgroundColor: "hsl(var(--color-muted))",
                    borderColor: "hsl(var(--color-border))",
                  }}
                >
                  <p className="text-foreground font-bold">{s.stage}</p>
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "hsl(var(--accent-avatar-from))" }}
                  >
                    {s.count}
                  </p>
                </div>
                {s.apps.map((app, j) => (
                  <div
                    key={j}
                    className="bg-card border-border hover:border-primary/30 cursor-pointer rounded-lg border-2 p-3 transition-all"
                  >
                    <p className="text-foreground mb-1 text-sm font-bold">
                      {app.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {app.amount}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   15. Funding Timeline Card
   ═══════════════════════════════════════════════ */
export const FundingTimelineCard: Story = {
  name: "15 – Funding Timeline",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  const steps = [
    { name: "Application Submitted", date: "Jan 15, 2024", status: "completed" },
    { name: "Document Verification", date: "Jan 18, 2024", status: "completed" },
    { name: "Underwriting Review", date: "In Progress", status: "active" },
    { name: "Credit Committee", date: "Pending", status: "pending" },
    { name: "Final Approval", date: "Pending", status: "pending" },
    { name: "Funding", date: "Pending", status: "pending" },
  ]
  const dotStyle = (s) => ({
    width: 12, height: 12, borderRadius: "50%",
    backgroundColor: s === "completed" ? "hsl(var(--accent-earned-from))" : s === "active" ? "hsl(var(--accent-applications-from))" : "hsl(var(--color-border))",
  })
  return (
    <Card className="border-2 border-border">
      <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" style={{ color: "hsl(var(--accent-avatar-from))" }} />Funding Timeline</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-4">
              <div style={dotStyle(s.status)} />
              <div className="flex-1"><p className="text-sm font-semibold text-foreground">{s.name}</p></div>
              <p className="text-xs text-muted-foreground">{s.date}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const steps = [
      {
        name: "Application Submitted",
        date: "Jan 15, 2024",
        status: "completed",
      },
      {
        name: "Document Verification",
        date: "Jan 18, 2024",
        status: "completed",
      },
      { name: "Underwriting Review", date: "In Progress", status: "active" },
      { name: "Credit Committee", date: "Pending", status: "pending" },
      { name: "Final Approval", date: "Pending", status: "pending" },
      { name: "Funding", date: "Pending", status: "pending" },
    ];
    const dotStyle = (s: string) => ({
      width: 12,
      height: 12,
      borderRadius: "50%",
      backgroundColor:
        s === "completed"
          ? "hsl(var(--accent-earned-from))"
          : s === "active"
            ? "hsl(var(--accent-applications-from))"
            : "hsl(var(--color-border))",
    });
    return (
      <Card className="border-border border-2" style={{ maxWidth: 480 }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock
              className="h-5 w-5"
              style={{ color: "hsl(var(--accent-avatar-from))" }}
            />
            Funding Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-row items-center gap-4">
                <div style={dotStyle(s.status)} />
                <div className="flex flex-1 flex-row">
                  <p className="text-foreground text-sm font-semibold">
                    {s.name}
                  </p>
                </div>
                <p className="text-muted-foreground text-xs">{s.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   16. Loan Overview Card
   ═══════════════════════════════════════════════ */
export const LoanOverviewCard: Story = {
  name: "16 – Loan Overview",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const items = [
    { label: "Original Amount", value: "$250,000" },
    { label: "Remaining Balance", value: "$235,000", color: "hsl(var(--accent-applications-from))" },
    { label: "Monthly Payment", value: "$2,500" },
    { label: "Interest Rate", value: "12.25%" },
  ]
  return (
    <Card className="border-2" style={{ borderColor: "hsl(var(--accent-applications-border))" }}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2"><DollarSign className="w-6 h-6" style={{ color: "hsl(var(--accent-applications-from))" }} />Loan Overview</span>
          <span className="px-3 py-1 rounded-full text-sm font-semibold" style={{ backgroundColor: "rgb(220 252 231)", color: "rgb(21 128 61)", border: "1px solid rgb(187 247 208)" }}>Active</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "1rem" }} className="mb-4">
          {items.map((item, i) => (
            <div key={i} className="p-4 bg-card rounded-xl border border-border">
              <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
              <p className="text-xl font-bold" style={{ color: item.color || "hsl(var(--color-foreground))" }}>{item.value}</p>
            </div>
          ))}
        </div>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-muted-foreground">Loan Progress</span>
            <span className="text-sm font-bold" style={{ color: "hsl(var(--accent-applications-from))" }}>4.2% paid</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "hsl(var(--color-border))" }}>
            <div className="h-full rounded-full" style={{ width: "4.2%", background: "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))" }} />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground"><span>5 payments made</span><span>115 remaining</span></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.75rem" }}>
          <Button style={{ backgroundColor: "hsl(var(--accent-applications-from))", color: "white" }}><CreditCard className="w-4 h-4 mr-2" />Make Payment</Button>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Statements</Button>
          <Button variant="outline">Refinance</Button>
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const items = [
      { label: "Original Amount", value: "$250,000" },
      {
        label: "Remaining Balance",
        value: "$235,000",
        color: "hsl(var(--accent-applications-from))",
      },
      { label: "Monthly Payment", value: "$2,500" },
      { label: "Interest Rate", value: "12.25%" },
    ];
    return (
      <Card
        className="border-2"
        style={{ borderColor: "hsl(var(--accent-applications-border))" }}
      >
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <DollarSign
                className="h-6 w-6"
                style={{ color: "hsl(var(--accent-applications-from))" }}
              />
              Loan Overview
            </span>
            <span
              className="rounded-full px-3 py-1 text-sm font-semibold"
              style={{
                backgroundColor: "rgb(220 252 231)",
                color: "rgb(21 128 61)",
                border: "1px solid rgb(187 247 208)",
              }}
            >
              Active
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="mb-4 grid grid-cols-4"
            style={{
              gap: "1rem",
            }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                className="bg-card border-border rounded-xl border p-4"
              >
                <p className="text-muted-foreground mb-1 text-xs">
                  {item.label}
                </p>
                <p
                  className="text-xl font-bold"
                  style={{
                    color: item.color || "hsl(var(--color-foreground))",
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div className="mb-4">
            <div className="mb-2 flex flex-row items-center justify-between">
              <span className="text-muted-foreground text-sm font-semibold">
                Loan Progress
              </span>
              <span
                className="text-sm font-bold"
                style={{ color: "hsl(var(--accent-applications-from))" }}
              >
                4.2% paid
              </span>
            </div>
            <div
              className="h-3 overflow-hidden rounded-full"
              style={{ backgroundColor: "hsl(var(--color-border))" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: "4.2%",
                  background:
                    "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))",
                }}
              />
            </div>
            <div className="text-muted-foreground mt-2 flex flex-row items-center justify-between text-xs">
              <span>5 payments made</span>
              <span>115 remaining</span>
            </div>
          </div>
          <div
            className="grid grid-cols-3"
            style={{
              gap: "0.75rem",
            }}
          >
            <Button
              style={{
                backgroundColor: "hsl(var(--accent-applications-from))",
                color: "white",
              }}
            >
              <CreditCard className="mr-2 h-4 w-4" />
              Make Payment
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Statements
            </Button>
            <Button variant="outline">Refinance</Button>
          </div>
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   17. Payment Detail Cards
   ═══════════════════════════════════════════════ */
export const PaymentDetailCard: Story = {
  name: "17 – Payment Detail",
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"

export function Pattern() {
  const cards = [
    { label: "Next Payment", value: "$2,500", sub: "Due: January 15, 2025", Icon: Calendar, bg: "linear-gradient(135deg, hsl(var(--accent-conversion-from) / 0.05), hsl(var(--accent-applications-from) / 0.05))", border: "hsl(var(--accent-conversion-border))", iconColor: "hsl(var(--accent-conversion-from))" },
    { label: "Last Payment", value: "$2,500", sub: "Paid: December 15, 2024", Icon: CheckCircle, bg: "linear-gradient(135deg, hsl(var(--accent-earned-from) / 0.06), hsl(var(--accent-earned-from) / 0.12))", border: "hsl(var(--accent-earned-border))", iconColor: "hsl(var(--accent-earned-from))" },
    { label: "Interest Paid", value: "$18,500", sub: "Total to date", Icon: TrendingUp, bg: "linear-gradient(135deg, hsl(var(--accent-commission-from) / 0.05), hsl(var(--accent-commission-from) / 0.08))", border: "hsl(var(--accent-commission-border))", iconColor: "hsl(var(--accent-commission-from))" },
    { label: "Payoff Amount", value: "$237,500", sub: "As of today", Icon: DollarSign, bg: "linear-gradient(135deg, hsl(var(--accent-applications-from) / 0.05), hsl(var(--accent-applications-from) / 0.08))", border: "hsl(var(--accent-applications-border))", iconColor: "hsl(var(--accent-applications-from))" },
  ]
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1rem" }}>
      {cards.map((c, i) => (
        <div key={i} className="p-4 rounded-xl border" style={{ background: c.bg, borderColor: c.border }}>
          <div className="flex items-center gap-3 mb-2"><c.Icon className="w-5 h-5" style={{ color: c.iconColor }} /><p className="text-sm font-semibold text-muted-foreground">{c.label}</p></div>
          <p className="text-2xl font-bold text-foreground mb-1">{c.value}</p>
          <p className="text-xs text-muted-foreground">{c.sub}</p>
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => {
    const cards = [
      {
        label: "Next Payment",
        value: "$2,500",
        sub: "Due: January 15, 2025",
        Icon: Calendar,
        bg: "linear-gradient(135deg, hsl(var(--accent-conversion-from) / 0.05), hsl(var(--accent-applications-from) / 0.05))",
        border: "hsl(var(--accent-conversion-border))",
        iconColor: "hsl(var(--accent-conversion-from))",
      },
      {
        label: "Last Payment",
        value: "$2,500",
        sub: "Paid: December 15, 2024",
        Icon: CheckCircle,
        bg: "linear-gradient(135deg, hsl(var(--accent-earned-from) / 0.06), hsl(var(--accent-earned-from) / 0.12))",
        border: "hsl(var(--accent-earned-border))",
        iconColor: "hsl(var(--accent-earned-from))",
      },
      {
        label: "Interest Paid",
        value: "$18,500",
        sub: "Total to date",
        Icon: TrendingUp,
        bg: "linear-gradient(135deg, hsl(var(--accent-commission-from) / 0.05), hsl(var(--accent-commission-from) / 0.08))",
        border: "hsl(var(--accent-commission-border))",
        iconColor: "hsl(var(--accent-commission-from))",
      },
      {
        label: "Payoff Amount",
        value: "$237,500",
        sub: "As of today",
        Icon: DollarSign,
        bg: "linear-gradient(135deg, hsl(var(--accent-applications-from) / 0.05), hsl(var(--accent-applications-from) / 0.08))",
        border: "hsl(var(--accent-applications-border))",
        iconColor: "hsl(var(--accent-applications-from))",
      },
    ];
    return (
      <div
        className="grid grid-cols-2"
        style={{
          gap: "1rem",
        }}
      >
        {cards.map((c, i) => (
          <div
            key={i}
            className="rounded-xl border p-4"
            style={{ background: c.bg, borderColor: c.border }}
          >
            <div className="mb-2 flex flex-row items-center gap-3">
              <c.Icon className="h-5 w-5" style={{ color: c.iconColor }} />
              <p className="text-muted-foreground text-sm font-semibold">
                {c.label}
              </p>
            </div>
            <p className="text-foreground mb-1 text-2xl font-bold">{c.value}</p>
            <p className="text-muted-foreground text-xs">{c.sub}</p>
          </div>
        ))}
      </div>
    );
  },
};

/* ═══════════════════════════════════════════════
   18. Business Info Card
   ═══════════════════════════════════════════════ */
export const BusinessInfoCard: Story = {
  name: "18 – Business Info",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Card className="border-2" style={{ borderColor: "hsl(var(--accent-conversion-border))", maxWidth: 400 }}>
      <CardHeader><CardTitle className="flex items-center gap-2"><Building2 className="w-5 h-5" style={{ color: "hsl(var(--accent-conversion-from))" }} />Business Information</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Business Name</span><span className="font-semibold text-foreground">Acme Corporation LLC</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Entity Type</span><span className="font-semibold text-foreground">LLC</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">EIN</span><span className="font-semibold text-foreground">12-3456789</span></div>
          <div className="pt-3 border-t border-border space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="w-4 h-4" />123 Main Street, Suite 400, New York, NY 10001</div>
            <div className="flex items-center gap-2 text-muted-foreground"><Phone className="w-4 h-4" />(555) 123-4567</div>
            <div className="flex items-center gap-2 text-muted-foreground"><Mail className="w-4 h-4" />contact@acmecorp.com</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => (
    <Card
      className="border-2"
      style={{
        borderColor: "hsl(var(--accent-conversion-border))",
        maxWidth: 400,
      }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2
            className="h-5 w-5"
            style={{ color: "hsl(var(--accent-conversion-from))" }}
          />
          Business Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 text-sm">
          <div className="flex flex-row justify-between">
            <span className="text-muted-foreground">Business Name</span>
            <span className="text-foreground font-semibold">
              Acme Corporation LLC
            </span>
          </div>
          <div className="flex flex-row justify-between">
            <span className="text-muted-foreground">Entity Type</span>
            <span className="text-foreground font-semibold">LLC</span>
          </div>
          <div className="flex flex-row justify-between">
            <span className="text-muted-foreground">EIN</span>
            <span className="text-foreground font-semibold">12-3456789</span>
          </div>
          <div className="border-border space-y-2 border-t pt-3">
            <div className="text-muted-foreground flex flex-row items-center gap-2">
              <MapPin className="h-4 w-4" />
              123 Main Street, Suite 400, New York, NY 10001
            </div>
            <div className="text-muted-foreground flex flex-row items-center gap-2">
              <Phone className="h-4 w-4" />
              (555) 123-4567
            </div>
            <div className="text-muted-foreground flex flex-row items-center gap-2">
              <Mail className="h-4 w-4" />
              contact@acmecorp.com
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  ),
};

/* ═══════════════════════════════════════════════
   19. Payment History Table Card
   ═══════════════════════════════════════════════ */
export const PaymentHistoryCard: Story = {
  name: "19 – Payment History",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  const payments = [
    { date: "Dec 15, 2024", amount: "$2,500", principal: "$1,850", interest: "$650", balance: "$235,000" },
    { date: "Nov 15, 2024", amount: "$2,500", principal: "$1,835", interest: "$665", balance: "$236,850" },
    { date: "Oct 15, 2024", amount: "$2,500", principal: "$1,820", interest: "$680", balance: "$238,685" },
  ]
  return (
    <Card className="border-2 border-border">
      <CardHeader><CardTitle>Payment History</CardTitle></CardHeader>
      <CardContent>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr", gap: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "hsl(var(--color-muted-foreground))", marginBottom: "0.75rem" }}>
          <div>Date</div><div>Amount</div><div>Principal</div><div>Interest</div><div>Balance</div>
        </div>
        {payments.map((p, i) => (
          <div key={i} className="border-t border-border py-3" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr", gap: "0.5rem", fontSize: "0.875rem" }}>
            <div className="text-foreground">{p.date}</div>
            <div className="font-semibold text-foreground">{p.amount}</div>
            <div className="text-muted-foreground">{p.principal}</div>
            <div className="text-muted-foreground">{p.interest}</div>
            <div className="font-semibold text-foreground">{p.balance}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const payments = [
      {
        date: "Dec 15, 2024",
        amount: "$2,500",
        principal: "$1,850",
        interest: "$650",
        balance: "$235,000",
      },
      {
        date: "Nov 15, 2024",
        amount: "$2,500",
        principal: "$1,835",
        interest: "$665",
        balance: "$236,850",
      },
      {
        date: "Oct 15, 2024",
        amount: "$2,500",
        principal: "$1,820",
        interest: "$680",
        balance: "$238,685",
      },
      {
        date: "Sep 15, 2024",
        amount: "$2,500",
        principal: "$1,805",
        interest: "$695",
        balance: "$240,505",
      },
      {
        date: "Aug 15, 2024",
        amount: "$2,500",
        principal: "$1,790",
        interest: "$710",
        balance: "$242,310",
      },
    ];
    return (
      <Card className="border-border border-2">
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "hsl(var(--color-muted-foreground))",
              marginBottom: "0.75rem",
              gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr",
              gap: "0.5rem",
            }}
            className="grid"
          >
            <div>Date</div>
            <div>Amount</div>
            <div>Principal</div>
            <div>Interest</div>
            <div>Balance</div>
          </div>
          {payments.map((p, i) => (
            <div
              key={i}
              className="border-border grid border-t py-3"
              style={{
                fontSize: "0.875rem",
                gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr",
                gap: "0.5rem",
              }}
            >
              <div className="text-foreground">{p.date}</div>
              <div className="text-foreground font-semibold">{p.amount}</div>
              <div className="text-muted-foreground">{p.principal}</div>
              <div className="text-muted-foreground">{p.interest}</div>
              <div className="text-foreground font-semibold">{p.balance}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  },
};

/* ═══════════════════════════════════════════════
   20. Product Conversion Card
   ═══════════════════════════════════════════════ */
export const ProductConversionCard: Story = {
  name: "20 – Product Conversion",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  const products = [
    { product: "SBA 7(a)", apps: 15, funded: 5, rate: 33, grad: { background: "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))" } },
    { product: "Working Capital", apps: 10, funded: 2, rate: 20, grad: { background: "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))" } },
    { product: "Equipment Financing", apps: 8, funded: 1, rate: 13, grad: { background: "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))" } },
    { product: "Real Estate", apps: 7, funded: 0, rate: 0, grad: { background: "linear-gradient(135deg, hsl(var(--accent-commission-from)), hsl(var(--accent-commission-to)))" } },
  ]
  return (
    <Card className="border-2 border-border">
      <CardHeader><CardTitle className="flex items-center gap-2"><Award className="w-5 h-5" style={{ color: "hsl(var(--accent-avatar-from))" }} />Product Conversions</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((p, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-foreground">{p.product}</span>
                <span className="text-sm font-bold" style={{ color: "hsl(var(--accent-avatar-from))" }}>{p.rate}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "hsl(var(--color-border))" }}>
                <div className="h-full rounded-full" style={{ width: p.rate + "%", ...p.grad }} />
              </div>
              <div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
                <span>{p.apps} applications</span><span>{p.funded} funded</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => {
    const products = [
      {
        product: "SBA 7(a)",
        apps: 15,
        funded: 5,
        rate: 33,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-applications-from)), hsl(var(--accent-applications-to)))",
        },
      },
      {
        product: "Working Capital",
        apps: 10,
        funded: 2,
        rate: 20,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-conversion-from)), hsl(var(--accent-conversion-to)))",
        },
      },
      {
        product: "Equipment Financing",
        apps: 8,
        funded: 1,
        rate: 13,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-earned-from)), hsl(var(--accent-earned-to)))",
        },
      },
      {
        product: "Real Estate",
        apps: 7,
        funded: 0,
        rate: 0,
        grad: {
          background:
            "linear-gradient(135deg, hsl(var(--accent-commission-from)), hsl(var(--accent-commission-to)))",
        },
      },
    ];
    return (
      <Card className="border-border border-2" style={{ maxWidth: 480 }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award
              className="h-5 w-5"
              style={{ color: "hsl(var(--accent-avatar-from))" }}
            />
            Product Conversions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.map((p, i) => (
              <div key={i}>
                <div className="mb-1 flex flex-row items-center justify-between">
                  <span className="text-foreground text-sm font-semibold">
                    {p.product}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "hsl(var(--accent-avatar-from))" }}
                  >
                    {p.rate}%
                  </span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full"
                  style={{ backgroundColor: "hsl(var(--color-border))" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${p.rate}%`, ...p.grad }}
                  />
                </div>
                <div className="text-muted-foreground mt-1 flex flex-row items-center justify-between text-xs">
                  <span>{p.apps} applications</span>
                  <span>{p.funded} funded</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  },
};
