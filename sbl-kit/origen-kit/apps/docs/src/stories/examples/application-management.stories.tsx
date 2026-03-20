import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Plus,
  Search,
  Filter,
  Eye,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  DollarSign,
} from "lucide-react";
import { Card, CardContent, Button, Input } from "@origen-kit/ui";

const applications = [
  {
    id: "APP-2024-001",
    business_name: "ABC Corporation",
    amount: 250000,
    product: "SBA 7(a)",
    status: "UNDER_REVIEW",
    lastActivity: "2026-01-19",
    commission: 5000,
  },
  {
    id: "APP-2024-002",
    business_name: "XYZ Restaurant Group",
    amount: 150000,
    product: "Working Capital",
    status: "DOCUMENTS_PENDING",
    lastActivity: "2026-01-18",
    commission: 3000,
  },
  {
    id: "APP-2024-003",
    business_name: "123 Manufacturing Inc",
    amount: 500000,
    product: "Equipment Financing",
    status: "APPROVED",
    lastActivity: "2026-01-20",
    commission: 10000,
  },
  {
    id: "APP-2024-004",
    business_name: "Smith Tech Solutions",
    amount: 175000,
    product: "SBA 7(a)",
    status: "DRAFT",
    lastActivity: "2026-01-15",
    commission: 3500,
  },
  {
    id: "APP-2024-005",
    business_name: "Jones Real Estate",
    amount: 800000,
    product: "Real Estate",
    status: "FUNDED",
    lastActivity: "2026-01-19",
    commission: 16000,
  },
  {
    id: "APP-2024-006",
    business_name: "Green Energy Solutions",
    amount: 300000,
    product: "SBA 7(a)",
    status: "UNDER_REVIEW",
    lastActivity: "2026-01-18",
    commission: 6000,
  },
  {
    id: "APP-2024-007",
    business_name: "Bakery Delights",
    amount: 120000,
    product: "Working Capital",
    status: "APPROVED",
    lastActivity: "2026-01-19",
    commission: 2400,
  },
  {
    id: "APP-2024-008",
    business_name: "Tech Innovators LLC",
    amount: 450000,
    product: "Equipment Financing",
    status: "FUNDED",
    lastActivity: "2026-01-20",
    commission: 9000,
  },
];

const statusConfig: Record<
  string,
  {
    label: string;
    classes: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  DRAFT: {
    label: "New",
    classes: "bg-muted text-muted-foreground border-border",
    icon: FileText,
  },
  DOCUMENTS_PENDING: {
    label: "Documents Pending",
    classes: "bg-amber-100 text-amber-700 border-amber-400",
    icon: AlertCircle,
  },
  UNDER_REVIEW: {
    label: "Under Review",
    classes: "bg-purple-100 text-purple-700 border-purple-300",
    icon: Clock,
  },
  APPROVED: {
    label: "Approved",
    classes: "bg-emerald-100 text-emerald-700 border-emerald-300",
    icon: CheckCircle,
  },
  FUNDED: {
    label: "Funded",
    classes: "bg-green-100 text-green-700 border-green-300",
    icon: CheckCircle,
  },
  DECLINED: {
    label: "Declined",
    classes: "bg-red-100 text-red-700 border-red-300",
    icon: AlertCircle,
  },
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);

const statsData = [
  {
    label: "All Applications",
    value: applications.length,
    iconWrapClass:
      "bg-gradient-to-br from-[hsl(var(--accent-apps-total-from))] to-[hsl(var(--accent-apps-total-to))]",
  },
  {
    label: "In Progress",
    value: applications.filter((a) => a.status === "UNDER_REVIEW").length,
    iconWrapClass:
      "bg-gradient-to-br from-[hsl(var(--accent-apps-progress-from))] to-[hsl(var(--accent-apps-progress-to))]",
  },
  {
    label: "Approved",
    value: applications.filter((a) => a.status === "APPROVED").length,
    iconWrapClass:
      "bg-gradient-to-br from-[hsl(var(--accent-apps-approved-from))] to-[hsl(var(--accent-apps-approved-to))]",
  },
  {
    label: "Funded",
    value: applications.filter((a) => a.status === "FUNDED").length,
    iconWrapClass:
      "bg-gradient-to-br from-[hsl(var(--accent-apps-funded-from))] to-[hsl(var(--accent-apps-funded-to))]",
  },
];

const buttonStyle = {
  background:
    "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
};
const activeTabStyle = { backgroundColor: "hsl(var(--primary))" };

function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status];
  if (!config) return null;
  const Icon = config.icon;
  return (
    <span
      className={`flex items-center gap-1 rounded-full border-2 px-3 py-1 text-xs font-bold ${config.classes}`}
    >
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}

const meta: Meta = {
  title: "Examples/Application Management",
  parameters: {
    docs: {
      description: {
        component:
          "An application management dashboard showing stat cards, search/filter controls, status tabs, and a list of loan applications with status badges and action buttons. Built with Card, Button, Input, and Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, Button, Input } from "@origen-kit/ui"

export function Pattern() {
  const [filterStatus, setFilterStatus] = React.useState("all")
  const [searchTerm, setSearchTerm] = React.useState("")

  const applications = [
    { id: "APP-2024-001", business_name: "ABC Corporation", amount: 250000, product: "SBA 7(a)", status: "UNDER_REVIEW", lastActivity: "2026-01-19", commission: 5000 },
    { id: "APP-2024-002", business_name: "XYZ Restaurant Group", amount: 150000, product: "Working Capital", status: "DOCUMENTS_PENDING", lastActivity: "2026-01-18", commission: 3000 },
    { id: "APP-2024-003", business_name: "123 Manufacturing Inc", amount: 500000, product: "Equipment Financing", status: "APPROVED", lastActivity: "2026-01-20", commission: 10000 },
    { id: "APP-2024-004", business_name: "Smith Tech Solutions", amount: 175000, product: "SBA 7(a)", status: "DRAFT", lastActivity: "2026-01-15", commission: 3500 },
    { id: "APP-2024-005", business_name: "Jones Real Estate", amount: 800000, product: "Real Estate", status: "FUNDED", lastActivity: "2026-01-19", commission: 16000 },
    { id: "APP-2024-006", business_name: "Green Energy Solutions", amount: 300000, product: "SBA 7(a)", status: "UNDER_REVIEW", lastActivity: "2026-01-18", commission: 6000 },
    { id: "APP-2024-007", business_name: "Bakery Delights", amount: 120000, product: "Working Capital", status: "APPROVED", lastActivity: "2026-01-19", commission: 2400 },
    { id: "APP-2024-008", business_name: "Tech Innovators LLC", amount: 450000, product: "Equipment Financing", status: "FUNDED", lastActivity: "2026-01-20", commission: 9000 },
  ]

  const statusConfig = {
    DRAFT: { label: "New", classes: "bg-muted text-muted-foreground border-border", Icon: FileText },
    DOCUMENTS_PENDING: { label: "Documents Pending", classes: "bg-amber-100 text-amber-700 border-amber-400", Icon: AlertCircle },
    UNDER_REVIEW: { label: "Under Review", classes: "bg-purple-100 text-purple-700 border-purple-300", Icon: Clock },
    APPROVED: { label: "Approved", classes: "bg-emerald-100 text-emerald-700 border-emerald-300", Icon: CheckCircle },
    FUNDED: { label: "Funded", classes: "bg-green-100 text-green-700 border-green-300", Icon: CheckCircle },
    DECLINED: { label: "Declined", classes: "bg-red-100 text-red-700 border-red-300", Icon: AlertCircle },
  }

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(amount)

  const statsData = [
    { label: "All Applications", value: applications.length, iconWrapClass: "bg-gradient-to-br from-[hsl(var(--accent-apps-total-from))] to-[hsl(var(--accent-apps-total-to))]" },
    { label: "In Progress", value: applications.filter(a => a.status === "UNDER_REVIEW").length, iconWrapClass: "bg-gradient-to-br from-[hsl(var(--accent-apps-progress-from))] to-[hsl(var(--accent-apps-progress-to))]" },
    { label: "Approved", value: applications.filter(a => a.status === "APPROVED").length, iconWrapClass: "bg-gradient-to-br from-[hsl(var(--accent-apps-approved-from))] to-[hsl(var(--accent-apps-approved-to))]" },
    { label: "Funded", value: applications.filter(a => a.status === "FUNDED").length, iconWrapClass: "bg-gradient-to-br from-[hsl(var(--accent-apps-funded-from))] to-[hsl(var(--accent-apps-funded-to))]" },
  ]

  const buttonStyle = { background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }
  const activeTabStyle = { backgroundColor: "hsl(var(--primary))" }

  const filterTabs = [
    { key: "all", label: "All", count: applications.length },
    { key: "DRAFT", label: "New", count: applications.filter(a => a.status === "DRAFT").length },
    { key: "DOCUMENTS_PENDING", label: "Documents Pending", count: applications.filter(a => a.status === "DOCUMENTS_PENDING").length },
    { key: "UNDER_REVIEW", label: "Under Review", count: applications.filter(a => a.status === "UNDER_REVIEW").length },
    { key: "APPROVED", label: "Approved", count: applications.filter(a => a.status === "APPROVED").length },
    { key: "FUNDED", label: "Funded", count: applications.filter(a => a.status === "FUNDED").length },
    { key: "DECLINED", label: "Declined", count: applications.filter(a => a.status === "DECLINED").length },
  ]

  const filtered = applications.filter(a => {
    const matchesStatus = filterStatus === "all" || a.status === filterStatus
    const matchesSearch = !searchTerm || a.business_name.toLowerCase().includes(searchTerm.toLowerCase()) || a.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <div className="space-y-6">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "1rem" }}>
        {statsData.map((stat, i) => (
          <Card key={i} className="cursor-pointer border-2 border-border hover:border-primary/30 transition-all hover:shadow-lg">
            <CardContent className="p-4">
              <div className={\`w-10 h-10 rounded-lg flex items-center justify-center mb-2 \${stat.iconWrapClass}\`}>
                <FileText className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 max-w-2xl">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-muted-foreground" style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)" }} />
            <Input placeholder="Search applications..." style={{ paddingLeft: "2.5rem" }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-5 h-5" />
          </Button>
        </div>
        <Button style={buttonStyle}>
          <Plus className="w-5 h-5 mr-2" />
          New Application
        </Button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {filterTabs.map((tab) => (
          <Button
            key={tab.key}
            variant={filterStatus === tab.key ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus(tab.key)}
            style={filterStatus === tab.key ? activeTabStyle : undefined}
          >
            {tab.label} ({tab.count})
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((app) => {
          const config = statusConfig[app.status]
          if (!config) return null
          const StatusIcon = config.Icon
          return (
            <Card key={app.id} className="border-2 border-border hover:border-primary/30 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-foreground">{app.business_name}</h3>
                      <span
                        className={\`px-3 py-1 rounded-full text-xs font-bold border-2 flex items-center gap-1 \${config.classes}\`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {config.label}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1rem" }} className="mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Application ID</p>
                        <p className="text-sm font-semibold text-foreground">{app.id}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Loan Amount</p>
                        <p className="text-sm font-semibold text-foreground">{formatCurrency(app.amount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Product</p>
                        <p className="text-sm font-semibold text-foreground">{app.product}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                      <span>Last updated: {app.lastActivity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="px-3 py-1 rounded-lg border-2 bg-muted border-border flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-sm font-bold">{formatCurrency(app.commission)}</span>
                        <span className="text-xs font-semibold text-muted-foreground">Est. Commission</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Document Briefcase
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}`,
  },
  render: function ApplicationManagement() {
    const [filterStatus, setFilterStatus] = React.useState("all");
    const [searchTerm, setSearchTerm] = React.useState("");

    const filterTabs = [
      { key: "all", label: "All", count: applications.length },
      {
        key: "DRAFT",
        label: "New",
        count: applications.filter((a) => a.status === "DRAFT").length,
      },
      {
        key: "DOCUMENTS_PENDING",
        label: "Documents Pending",
        count: applications.filter((a) => a.status === "DOCUMENTS_PENDING")
          .length,
      },
      {
        key: "UNDER_REVIEW",
        label: "Under Review",
        count: applications.filter((a) => a.status === "UNDER_REVIEW").length,
      },
      {
        key: "APPROVED",
        label: "Approved",
        count: applications.filter((a) => a.status === "APPROVED").length,
      },
      {
        key: "FUNDED",
        label: "Funded",
        count: applications.filter((a) => a.status === "FUNDED").length,
      },
      {
        key: "DECLINED",
        label: "Declined",
        count: applications.filter((a) => a.status === "DECLINED").length,
      },
    ];

    const filtered = applications.filter((a) => {
      const matchesStatus = filterStatus === "all" || a.status === filterStatus;
      const matchesSearch =
        !searchTerm ||
        a.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });

    return (
      <div className="space-y-6">
        {/* Stat Cards */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "1rem",
          }}
        >
          {statsData.map((stat, i) => (
            <Card
              key={i}
              className="border-border hover:border-primary/30 cursor-pointer border-2 transition-all hover:shadow-lg"
            >
              <CardContent className="p-4">
                <div
                  className={`mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${stat.iconWrapClass}`}
                >
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <p className="text-foreground mb-1 text-2xl font-bold">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-xs">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        {/* Search & Actions */}
        <div className="flex items-center justify-between">
          <div className="flex max-w-2xl flex-1 items-center gap-3">
            <div className="relative flex-1">
              <Search
                className="text-muted-foreground h-5 w-5"
                style={{
                  position: "absolute",
                  left: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              />
              <Input
                placeholder="Search applications..."
                style={{ paddingLeft: "2.5rem" }}
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchTerm(e.target.value)
                }
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-5 w-5" />
            </Button>
          </div>
          <Button style={buttonStyle}>
            <Plus className="mr-2 h-5 w-5" />
            New Application
          </Button>
        </div>
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {filterTabs.map((tab) => (
            <Button
              key={tab.key}
              variant={filterStatus === tab.key ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterStatus(tab.key)}
              style={filterStatus === tab.key ? activeTabStyle : undefined}
            >
              {tab.label} ({tab.count})
            </Button>
          ))}
        </div>
        {/* Application Cards */}
        <div className="space-y-3">
          {filtered.map((app) => {
            const config = statusConfig[app.status];
            if (!config) return null;
            return (
              <Card
                key={app.id}
                className="border-border hover:border-primary/30 border-2 transition-all"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-foreground text-lg font-bold">
                          {app.business_name}
                        </h3>
                        <StatusBadge status={app.status} />
                      </div>
                      <div
                        className="mb-3 grid"
                        style={{
                          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                          gap: "1rem",
                        }}
                      >
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Application ID
                          </p>
                          <p className="text-foreground text-sm font-semibold">
                            {app.id}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Loan Amount
                          </p>
                          <p className="text-foreground text-sm font-semibold">
                            {formatCurrency(app.amount)}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Product
                          </p>
                          <p className="text-foreground text-sm font-semibold">
                            {app.product}
                          </p>
                        </div>
                      </div>
                      <div className="text-muted-foreground mb-2 flex items-center gap-4 text-xs">
                        <span>Last updated: {app.lastActivity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="bg-muted border-border flex items-center gap-2 rounded-lg border-2 px-3 py-1">
                          <DollarSign className="h-4 w-4" />
                          <span className="text-sm font-bold">
                            {formatCurrency(app.commission)}
                          </span>
                          <span className="text-muted-foreground text-xs font-semibold">
                            Est. Commission
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex items-center gap-2">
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
                        Document Briefcase
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  },
};
