import { useState } from "react";
import {
  TrendingUp,
  AlertCircle,
  ArrowUpRight,
  Plus,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Badge,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Textarea,
} from "@origen-kit/ui";
import { BorrowerSelectionModal } from "./BorrowerSelectionModal";

// ─── Types ────────────────────────────────────────────────────────────────────

type ApplicationStatus =
  | "NEW"
  | "DOCUMENTS"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "FUNDED";

type Application = {
  id: string;
  business_name: string;
  amount: number;
  status: ApplicationStatus;
};

type PerformanceStat = {
  label: string;
  value: string;
  subtext?: string;
  change?: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
};

type PipelineStage = {
  stage: string;
  count: number;
  applications: Array<{ name: string; amount: number }>;
};

type ActionItem = {
  id: number;
  priority: string;
  borrower: string;
  description: string;
  daysLeft: number;
};

type Advisor = {
  name: string;
  title: string;
  email: string;
  phone: string;
  avatar: string;
  availability: string;
  responseTime: string;
  specialties: string[];
};

type PriorityConfig = {
  classes: string;
  label: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const APPLICATIONS_DATA: Application[] = [
  {
    id: "APP-001",
    business_name: "NextGen Fitness Centers",
    amount: 380000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-002",
    business_name: "Urban Coffee Roasters",
    amount: 150000,
    status: "FUNDED",
  },
  {
    id: "APP-003",
    business_name: "Premium Logistics Inc",
    amount: 600000,
    status: "FUNDED",
  },
  {
    id: "APP-004",
    business_name: "Artisan Bakery Studio",
    amount: 120000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-005",
    business_name: "Fashion Forward Boutique",
    amount: 200000,
    status: "NEW",
  },
  {
    id: "APP-006",
    business_name: "Mobile Mechanic Services",
    amount: 80000,
    status: "FUNDED",
  },
  {
    id: "APP-007",
    business_name: "Green Energy Solutions LLC",
    amount: 500000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-008",
    business_name: "Boutique Hotel Group",
    amount: 800000,
    status: "APPROVED",
  },
  {
    id: "APP-009",
    business_name: "Sustainability Consulting",
    amount: 220000,
    status: "NEW",
  },
  {
    id: "APP-010",
    business_name: "Elite Staffing Solutions",
    amount: 300000,
    status: "FUNDED",
  },
  {
    id: "APP-011",
    business_name: "TechStart Innovations",
    amount: 250000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-012",
    business_name: "Digital Marketing Agency",
    amount: 175000,
    status: "APPROVED",
  },
  {
    id: "APP-013",
    business_name: "AI Solutions Group",
    amount: 450000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-014",
    business_name: "Acme Manufacturing Co.",
    amount: 350000,
    status: "NEW",
  },
  {
    id: "APP-015",
    business_name: "Premier Real Estate Investments",
    amount: 950000,
    status: "NEW",
  },
  {
    id: "APP-016",
    business_name: "Organic Farm Cooperative",
    amount: 280000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-017",
    business_name: "BuildRight Construction",
    amount: 400000,
    status: "APPROVED",
  },
  {
    id: "APP-018",
    business_name: "HealthCare Plus Clinic",
    amount: 300000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-019",
    business_name: "Cloud Integration Services",
    amount: 320000,
    status: "APPROVED",
  },
  {
    id: "APP-020",
    business_name: "Smart Home Automation Inc",
    amount: 420000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-021",
    business_name: "Farm Equipment Supply",
    amount: 380000,
    status: "FUNDED",
  },
  {
    id: "APP-022",
    business_name: "Fitness Center Network",
    amount: 275000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-023",
    business_name: "Smith Construction LLC",
    amount: 450000,
    status: "FUNDED",
  },
  {
    id: "APP-024",
    business_name: "Green Energy Corp",
    amount: 300000,
    status: "APPROVED",
  },
  {
    id: "APP-025",
    business_name: "Logistics Network Inc",
    amount: 520000,
    status: "FUNDED",
  },
  {
    id: "APP-026",
    business_name: "Hotel Management Group",
    amount: 750000,
    status: "FUNDED",
  },
  {
    id: "APP-027",
    business_name: "Healthcare Services Plus",
    amount: 275000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-028",
    business_name: "123 Tech Solutions",
    amount: 175000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-029",
    business_name: "Software Development Co",
    amount: 325000,
    status: "APPROVED",
  },
  {
    id: "APP-030",
    business_name: "Fashion Boutique Co",
    amount: 95000,
    status: "APPROVED",
  },
  {
    id: "APP-031",
    business_name: "Creative Agency Studio",
    amount: 180000,
    status: "NEW",
  },
  {
    id: "APP-032",
    business_name: "Real Estate Ventures",
    amount: 850000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-033",
    business_name: "Print Media Solutions",
    amount: 160000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-034",
    business_name: "Tech Innovators LLC",
    amount: 400000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-035",
    business_name: "Consulting Group Pro",
    amount: 210000,
    status: "APPROVED",
  },
  {
    id: "APP-036",
    business_name: "Auto Repair Center",
    amount: 135000,
    status: "UNDER_REVIEW",
  },
  {
    id: "APP-037",
    business_name: "Bakery Delights",
    amount: 120000,
    status: "NEW",
  },
  {
    id: "APP-038",
    business_name: "XYZ Restaurant Group",
    amount: 150000,
    status: "DOCUMENTS",
  },
  {
    id: "APP-039",
    business_name: "ABC Manufacturing Inc",
    amount: 250000,
    status: "NEW",
  },
  {
    id: "APP-040",
    business_name: "Education Tech Platform",
    amount: 290000,
    status: "NEW",
  },
];

const STATS_BY_STATUS = {
  NEW: APPLICATIONS_DATA.filter((a) => a.status === "NEW").length,
  DOCUMENTS: APPLICATIONS_DATA.filter((a) => a.status === "DOCUMENTS").length,
  UNDER_REVIEW: APPLICATIONS_DATA.filter((a) => a.status === "UNDER_REVIEW")
    .length,
  APPROVED: APPLICATIONS_DATA.filter((a) => a.status === "APPROVED").length,
  FUNDED: APPLICATIONS_DATA.filter((a) => a.status === "FUNDED").length,
};

const TOTAL_COMMISSIONS = APPLICATIONS_DATA.filter(
  (a) => a.status === "FUNDED",
).reduce((sum, a) => sum + a.amount * 0.02, 0);

const CONVERSION_RATE =
  APPLICATIONS_DATA.length > 0
    ? Math.round((STATS_BY_STATUS.FUNDED / APPLICATIONS_DATA.length) * 100)
    : 0;

const PERFORMANCE_STATS: PerformanceStat[] = [
  {
    label: "Applications",
    value: APPLICATIONS_DATA.length.toString(),
    bgClass: "bg-[hsl(var(--accent-dashboard-applications-bg))]",
    borderClass: "border-[hsl(var(--accent-dashboard-applications-border))]",
    textClass: "text-[hsl(var(--accent-dashboard-applications-text))]",
  },
  {
    label: "In Progress",
    value: (
      STATS_BY_STATUS.UNDER_REVIEW + STATS_BY_STATUS.DOCUMENTS
    ).toString(),
    bgClass: "bg-[hsl(var(--accent-dashboard-progress-bg))]",
    borderClass: "border-[hsl(var(--accent-dashboard-progress-border))]",
    textClass: "text-[hsl(var(--accent-dashboard-progress-text))]",
  },
  {
    label: "Approved",
    value: STATS_BY_STATUS.APPROVED.toString(),
    bgClass: "bg-[hsl(var(--accent-dashboard-approved-bg))]",
    borderClass: "border-[hsl(var(--accent-dashboard-approved-border))]",
    textClass: "text-[hsl(var(--accent-dashboard-approved-text))]",
  },
  {
    label: "Funded",
    value: STATS_BY_STATUS.FUNDED.toString(),
    bgClass: "bg-[hsl(var(--accent-dashboard-funded-bg))]",
    borderClass: "border-[hsl(var(--accent-dashboard-funded-border))]",
    textClass: "text-[hsl(var(--accent-dashboard-funded-text))]",
  },
  {
    label: "Commissions",
    value: `$${(TOTAL_COMMISSIONS / 1000).toFixed(1)}K`,
    subtext: "earned",
    bgClass: "bg-[hsl(var(--accent-dashboard-commissions-bg))]",
    borderClass: "border-[hsl(var(--accent-dashboard-commissions-border))]",
    textClass: "text-[hsl(var(--accent-dashboard-commissions-text))]",
  },
  {
    label: "Conversion",
    value: `${CONVERSION_RATE}%`,
    change: `+${CONVERSION_RATE}%`,
    bgClass: "bg-[hsl(var(--accent-dashboard-conversion-bg))]",
    borderClass: "border-[hsl(var(--accent-dashboard-conversion-border))]",
    textClass: "text-[hsl(var(--accent-dashboard-conversion-text))]",
  },
];

const PIPELINE_STAGES: PipelineStage[] = [
  {
    stage: "NEW",
    count: STATS_BY_STATUS.NEW,
    applications: APPLICATIONS_DATA.filter((a) => a.status === "NEW")
      .slice(0, 1)
      .map((a) => ({ name: a.business_name, amount: a.amount })),
  },
  {
    stage: "DOCUMENTS",
    count: STATS_BY_STATUS.DOCUMENTS,
    applications: APPLICATIONS_DATA.filter((a) => a.status === "DOCUMENTS")
      .slice(0, 1)
      .map((a) => ({ name: a.business_name, amount: a.amount })),
  },
  {
    stage: "REVIEW",
    count: STATS_BY_STATUS.UNDER_REVIEW,
    applications: APPLICATIONS_DATA.filter((a) => a.status === "UNDER_REVIEW")
      .slice(0, 1)
      .map((a) => ({ name: a.business_name, amount: a.amount })),
  },
  {
    stage: "APPROVED",
    count: STATS_BY_STATUS.APPROVED,
    applications: APPLICATIONS_DATA.filter((a) => a.status === "APPROVED")
      .slice(0, 1)
      .map((a) => ({ name: a.business_name, amount: a.amount })),
  },
  {
    stage: "FUNDED",
    count: STATS_BY_STATUS.FUNDED,
    applications: APPLICATIONS_DATA.filter((a) => a.status === "FUNDED")
      .slice(0, 1)
      .map((a) => ({ name: a.business_name, amount: a.amount })),
  },
];

const ACTION_ITEMS: ActionItem[] = [
  {
    id: 1,
    priority: "critical",
    borrower: "Artisan Bakery Studio",
    description: "Documents pending review",
    daysLeft: 2,
  },
  {
    id: 2,
    priority: "high",
    borrower: "Fashion Forward Boutique",
    description: "Additional info required",
    daysLeft: 3,
  },
  {
    id: 3,
    priority: "medium",
    borrower: "NextGen Fitness Centers",
    description: "Review financial docs",
    daysLeft: 5,
  },
  {
    id: 4,
    priority: "medium",
    borrower: "Green Energy Solutions LLC",
    description: "Complete application",
    daysLeft: 7,
  },
];

const ADVISOR: Advisor = {
  name: "Sarah Mitchell",
  title: "Senior Partner Success Manager",
  email: "sarah.mitchell@lendistry.com",
  phone: "(555) 789-0123",
  avatar: "SM",
  availability: "Mon-Fri, 9AM-6PM PST",
  responseTime: "Within 2 hours",
  specialties: ["SBA Loans", "Complex Deals", "Partner Training"],
};

// ─── Utils ────────────────────────────────────────────────────────────────────

const getPriorityConfig = (priority: string): PriorityConfig => {
  const configs: Record<string, PriorityConfig> = {
    critical: {
      classes: "bg-red-100 text-red-700 border-red-300",
      label: "Critical",
    },
    high: {
      classes: "bg-orange-100 text-orange-700 border-orange-300",
      label: "High",
    },
    medium: {
      classes: "bg-amber-100 text-amber-700 border-amber-300",
      label: "Medium",
    },
    low: {
      classes: "bg-slate-100 text-slate-700 border-slate-300",
      label: "Low",
    },
  };
  return configs[priority] || configs.medium;
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);

// ─── Component ────────────────────────────────────────────────────────────────

export function PartnerDashboardPage() {
  const [showBorrowerModal, setShowBorrowerModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    console.log("Sending message:", message);
    setMessage("");
    setShowMessageModal(false);
  };

  return (
    <>
      <div className="space-y-6">
        {/* Performance Stats */}
        <Card className="border-2 border-[hsl(var(--accent-dashboard-performance-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[hsl(var(--accent-dashboard-performance-foreground))]" />
              Performance This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
              {PERFORMANCE_STATS.map((stat, i) => (
                <div
                  key={i}
                  className={`rounded-lg border p-3 ${stat.bgClass} ${stat.borderClass}`}
                >
                  <p className="text-muted-foreground mb-1 text-xs">
                    {stat.label}
                  </p>
                  <p className={`text-2xl font-bold ${stat.textClass}`}>
                    {stat.value}
                  </p>
                  {stat.subtext && (
                    <p className="text-muted-foreground text-xs">
                      {stat.subtext}
                    </p>
                  )}
                  {stat.change && (
                    <div className="flex items-center gap-1 text-xs text-[hsl(var(--accent-dashboard-performance-foreground))]">
                      <ArrowUpRight className="h-3 w-3" />
                      <span>{stat.change}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pipeline Overview */}
        <Card className="border-border border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pipeline Overview</CardTitle>
              <Button
                onClick={() => setShowBorrowerModal(true)}
                style={{
                  background:
                    "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                }}
              >
                <Plus className="mr-2 h-4 w-4" />
                New Application
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-4">
              {PIPELINE_STAGES.map((stage, i) => (
                <div key={i} className="space-y-3">
                  <div className="bg-muted border-border rounded-lg border-2 p-3 text-center">
                    <p className="text-foreground font-bold">{stage.stage}</p>
                    <p className="text-primary text-2xl font-bold">
                      {stage.count}
                    </p>
                  </div>
                  {stage.applications.map((app, j) => (
                    <div
                      key={j}
                      className="bg-card border-border hover:border-primary/30 cursor-pointer rounded-lg border-2 p-3 transition-all"
                    >
                      <p className="text-foreground mb-1 text-sm font-bold">
                        {app.name}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {formatCurrency(app.amount)}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Items */}
        <Card className="border-primary/20 border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="text-primary h-5 w-5" />
                Action Items
              </CardTitle>
              <Badge variant="destructive" className="rounded-full">
                {ACTION_ITEMS.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {ACTION_ITEMS.map((item) => {
                const config = getPriorityConfig(item.priority);
                return (
                  <div
                    key={item.id}
                    className={`rounded-lg border-2 p-4 ${config.classes}`}
                  >
                    <div className="mb-2">
                      <p className="mb-1 text-sm font-bold">{item.borrower}</p>
                      <p className="mb-2 text-xs">{item.description}</p>
                      <Badge variant="secondary" className="rounded text-xs">
                        {item.daysLeft}d
                      </Badge>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2 w-full">
                      Take Action
                    </Button>
                  </div>
                );
              })}
            </div>
            <Button
              className="mt-4 w-full"
              style={{
                background:
                  "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
              }}
            >
              View All Action Items
            </Button>
          </CardContent>
        </Card>

        {/* Advisor Contact */}
        <Card className="border-primary/20 border-2">
          <CardHeader>
            <CardTitle className="text-lg">Your Partner Advisor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex items-start gap-4">
              <div
                className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl text-xl font-bold text-white"
                style={{
                  background:
                    "linear-gradient(to bottom right, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
                }}
              >
                {ADVISOR.avatar}
              </div>
              <div className="flex-1">
                <h3 className="text-foreground text-lg font-bold">
                  {ADVISOR.name}
                </h3>
                <p className="text-muted-foreground mb-2 text-sm">
                  {ADVISOR.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ADVISOR.specialties.map((specialty, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="rounded-full text-xs"
                    >
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-4 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="text-muted-foreground h-4 w-4" />
                <span className="text-primary cursor-pointer hover:underline">
                  {ADVISOR.email}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="text-muted-foreground h-4 w-4" />
                <span className="text-primary cursor-pointer hover:underline">
                  {ADVISOR.phone}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="text-muted-foreground h-4 w-4" />
                <span className="text-foreground">{ADVISOR.availability}</span>
              </div>
            </div>

            <div className="mb-4 rounded-lg border border-[hsl(var(--accent-dashboard-performance-border))] bg-[hsl(var(--accent-dashboard-approved-bg))] p-3">
              <p className="text-sm text-[hsl(var(--accent-dashboard-performance-foreground))]">
                <span className="font-semibold">Avg Response Time:</span>{" "}
                {ADVISOR.responseTime}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => (window.location.href = `tel:${ADVISOR.phone}`)}
              >
                <Phone className="mr-2 h-4 w-4" />
                Call
              </Button>
              <Button
                size="sm"
                className="w-full"
                style={{
                  background:
                    "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                }}
                onClick={() => setShowMessageModal(true)}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Message
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <BorrowerSelectionModal
        isOpen={showBorrowerModal}
        onClose={() => setShowBorrowerModal(false)}
      />

      <Dialog open={showMessageModal} onOpenChange={setShowMessageModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Message {ADVISOR.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-primary/10 border-primary/20 rounded-lg border p-3">
              <p className="text-foreground text-sm">
                Your advisor typically responds within{" "}
                {ADVISOR.responseTime.toLowerCase()}.
              </p>
            </div>
            <Textarea
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowMessageModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="flex-1"
                style={{
                  background:
                    "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                }}
              >
                Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
