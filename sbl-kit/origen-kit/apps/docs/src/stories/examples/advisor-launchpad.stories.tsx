import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle,
  Clock,
  DollarSign,
  ListTodo,
  MessageSquare,
  Sparkles,
  StickyNote,
  Target,
  Users,
  ArrowDownRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
} from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Advisor Launchpad",
  parameters: {
    docs: {
      description: {
        component:
          "A Launchpad-style portfolio view rebuilt from the prototype: portfolio stats, customer list cards, and AI investment analysis for each opportunity.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

type CollaborationNote = {
  id: number;
  author: string;
  timestamp: string;
  content: string;
};

type CollaborationTask = {
  id: number;
  title: string;
  assignedTo: string;
  status: "completed" | "in-progress" | "pending";
  priority: "high" | "medium" | "low";
  dueDate: string;
};

type CollaborationDiscussion = {
  id: number;
  author: string;
  timestamp: string;
  content: string;
};

type Collaboration = {
  notes: CollaborationNote[];
  tasks: CollaborationTask[];
  discussions: CollaborationDiscussion[];
};

type IntegrationInfo = {
  connected: boolean;
  system: string;
  lastSync: string;
};

type DocumentsInfo = {
  incomeStatement: { uploaded: boolean; date: string };
  balanceSheet: { uploaded: boolean; date: string };
  cashFlow: { uploaded: boolean; date: string };
};

type Metrics = {
  roe: number;
  roa: number;
  rnoa: number;
  nopat: number;
  workingCapital: number;
  currentRatio: number;
};

type OpportunityReasoning = {
  summary: string;
  strengths: string[];
  risks: string[];
  dataPoints: string[];
  recommendation: string;
};

type Opportunity = {
  type:
    | "expansion_loan"
    | "convertible_note"
    | "series_a"
    | "working_capital"
    | "equipment_financing";
  score: number;
  amount: number;
  aiConfidence: number;
  reasoning: OpportunityReasoning;
};

type Customer = {
  id: string;
  businessName: string;
  owner: string;
  loanAmount: number;
  loanDate: string;
  integrations: {
    erp: IntegrationInfo;
    bank: IntegrationInfo;
  };
  documents: DocumentsInfo;
  metrics: Metrics;
  healthScore: number;
  trend: "up" | "down" | "stable";
  opportunities: Opportunity[];
  collaboration: Collaboration;
};

const customers: Customer[] = [
  {
    id: "CUST-001",
    businessName: "Tech Solutions Inc",
    owner: "Robert Green",
    loanAmount: 250_000,
    loanDate: "2024-06-15",
    integrations: {
      erp: { connected: true, system: "QuickBooks", lastSync: "2025-01-22" },
      bank: {
        connected: true,
        system: "Chase Business",
        lastSync: "2025-01-22",
      },
    },
    documents: {
      incomeStatement: { uploaded: true, date: "2025-01-15" },
      balanceSheet: { uploaded: true, date: "2025-01-15" },
      cashFlow: { uploaded: true, date: "2025-01-15" },
    },
    metrics: {
      roe: 40,
      roa: 21.2,
      rnoa: 24.5,
      nopat: 154_050,
      workingCapital: 200_000,
      currentRatio: 2.67,
    },
    healthScore: 92,
    trend: "up",
    opportunities: [
      {
        type: "expansion_loan",
        score: 95,
        amount: 500_000,
        aiConfidence: 94,
        reasoning: {
          summary:
            "Exceptional growth trajectory with proven execution capabilities.",
          strengths: [
            "35% YoY revenue growth with expanding margins.",
            "Strong cash position and working capital.",
            "All integrations active with real-time data sync.",
          ],
          risks: [
            "Market expansion requires significant capital deployment.",
            "Competition in target markets may impact margins.",
          ],
          dataPoints: [
            "Revenue trends",
            "Cash flow analysis",
            "ERP integration",
          ],
          recommendation:
            "Strong candidate for $500K expansion loan. Recommend 5-year term at 7.2% APR with performance milestones.",
        },
      },
      {
        type: "convertible_note",
        score: 88,
        amount: 300_000,
        aiConfidence: 85,
        reasoning: {
          summary:
            "High-growth potential with solid fundamentals for equity participation.",
          strengths: [
            "ROE of 40% indicates efficient capital utilization.",
            "Tech sector positioning with scalable model.",
          ],
          risks: [
            "Market volatility may affect valuation at conversion.",
            "Limited financial history (< 3 years).",
          ],
          dataPoints: [
            "Valuation metrics",
            "Industry comps",
            "Growth projections",
          ],
          recommendation:
            "Consider convertible note with 20% discount and $3M valuation cap.",
        },
      },
    ],
    collaboration: {
      notes: [
        {
          id: 1,
          author: "Sarah Chen",
          timestamp: "2025-01-22T10:30:00",
          content:
            "Customer expressed interest in Series A. Schedule follow-up call next week.",
        },
        {
          id: 2,
          author: "Mike Johnson",
          timestamp: "2025-01-20T14:15:00",
          content:
            "Reviewed Q4 financials - strong performance across all metrics. Green light for expansion discussion.",
        },
      ],
      tasks: [
        {
          id: 1,
          title: "Prepare Series A term sheet",
          assignedTo: "Sarah Chen",
          status: "in-progress",
          priority: "high",
          dueDate: "2025-01-25",
        },
        {
          id: 2,
          title: "Schedule valuation review meeting",
          assignedTo: "Mike Johnson",
          status: "pending",
          priority: "medium",
          dueDate: "2025-01-27",
        },
      ],
      discussions: [
        {
          id: 1,
          author: "David Park",
          timestamp: "2025-01-21T16:45:00",
          content:
            "Should we consider co-investment partner for Series A? Customer is scaling faster than projected.",
        },
        {
          id: 2,
          author: "Sarah Chen",
          timestamp: "2025-01-21T17:20:00",
          content:
            "Good point. Let me reach out to our network. Their tech stack is impressive.",
        },
      ],
    },
  },
  {
    id: "CUST-002",
    businessName: "Restaurant Group LLC",
    owner: "Maria Rodriguez",
    loanAmount: 150_000,
    loanDate: "2024-09-10",
    integrations: {
      erp: { connected: true, system: "Toast POS", lastSync: "2025-01-22" },
      bank: {
        connected: true,
        system: "Bank of America",
        lastSync: "2025-01-21",
      },
    },
    documents: {
      incomeStatement: { uploaded: true, date: "2025-01-10" },
      balanceSheet: { uploaded: true, date: "2025-01-10" },
      cashFlow: { uploaded: true, date: "2025-01-10" },
    },
    metrics: {
      roe: 30.4,
      roa: 16.3,
      rnoa: 18.2,
      nopat: 80_580,
      workingCapital: 85_000,
      currentRatio: 1.89,
    },
    healthScore: 78,
    trend: "stable",
    opportunities: [
      {
        type: "working_capital",
        score: 82,
        amount: 75_000,
        aiConfidence: 79,
        reasoning: {
          summary: "Seasonal cash flow needs with stable repayment capacity.",
          strengths: [
            "Consistent revenue base with repeat customers.",
            "Current ratio shows adequate liquidity.",
          ],
          risks: [
            "Restaurant industry margin pressures.",
            "Seasonal revenue fluctuations.",
          ],
          dataPoints: [
            "Cash flow patterns",
            "Bank statements",
            "Seasonal trends",
          ],
          recommendation:
            "Approve $75K working capital line with quarterly reviews and seasonal payment flexibility.",
        },
      },
    ],
    collaboration: {
      notes: [
        {
          id: 1,
          author: "Lisa Martinez",
          timestamp: "2025-01-21T09:00:00",
          content:
            "Customer opened 2 new locations last quarter. Cash flow is tight but manageable.",
        },
      ],
      tasks: [
        {
          id: 1,
          title: "Review working capital requirements",
          assignedTo: "Lisa Martinez",
          status: "completed",
          priority: "high",
          dueDate: "2025-01-20",
        },
        {
          id: 2,
          title: "Discuss equipment upgrade plan",
          assignedTo: "Mike Johnson",
          status: "pending",
          priority: "low",
          dueDate: "2025-01-30",
        },
      ],
      discussions: [
        {
          id: 1,
          author: "Mike Johnson",
          timestamp: "2025-01-19T11:30:00",
          content:
            "Restaurant margins are improving. Consider structured finance option?",
        },
      ],
    },
  },
];

const portfolioStats = {
  totalCustomers: customers.length,
  totalDeployed: customers.reduce((sum, c) => sum + c.loanAmount, 0),
  avgHealthScore: Math.round(
    customers.reduce((sum, c) => sum + c.healthScore, 0) / customers.length,
  ),
  opportunityValue: customers.reduce(
    (sum, c) => sum + c.opportunities.reduce((inner, o) => inner + o.amount, 0),
    0,
  ),
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);

const formatPercent = (value: number) => `${value.toFixed(1)}%`;

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const getHealthScoreColor = (score: number) => {
  if (score >= 85) return "from-emerald-600 to-green-700";
  if (score >= 70) return "from-blue-600 to-indigo-700";
  return "from-amber-600 to-orange-600";
};

const getOpportunityConfig = (
  type: Opportunity["type"],
): {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
} => {
  const configs = {
    expansion_loan: {
      label: "Expansion Loan",
      icon: ArrowUpRight,
      color: "from-blue-600 to-indigo-700",
    },
    convertible_note: {
      label: "Convertible Note",
      icon: Target,
      color: "from-purple-600 to-indigo-700",
    },
    series_a: {
      label: "Series A Funding",
      icon: Activity,
      color: "from-indigo-600 to-purple-700",
    },
    working_capital: {
      label: "Working Capital",
      icon: DollarSign,
      color: "from-emerald-600 to-teal-700",
    },
    equipment_financing: {
      label: "Equipment Financing",
      icon: Sparkles,
      color: "from-slate-600 to-slate-700",
    },
  } as const;
  return configs[type] ?? configs.expansion_loan;
};

const getTaskStatusClasses = (status: CollaborationTask["status"]) => {
  switch (status) {
    case "completed":
      return "bg-emerald-100 text-emerald-700 border-emerald-300";
    case "in-progress":
      return "bg-blue-100 text-blue-700 border-blue-300";
    default:
      return "bg-slate-100 text-slate-700 border-slate-300";
  }
};

const getPriorityColor = (priority: CollaborationTask["priority"]) => {
  switch (priority) {
    case "high":
      return "text-red-600";
    case "medium":
      return "text-amber-600";
    default:
      return "text-slate-600";
  }
};

function AdvisorLaunchpadLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 rounded-xl hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Advisor Launchpad
                  </h1>
                  <p className="text-sm text-slate-600">
                    Portfolio insights & investment intelligence
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                className="gap-2 border-purple-300 text-purple-700 hover:bg-purple-50"
              >
                <Users className="h-4 w-4" />
                Team View
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="gap-2 border-indigo-300 text-indigo-700 hover:bg-indigo-50"
              >
                <MessageSquare className="h-4 w-4" />
                Advisor Chat
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        {/* Portfolio Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-2 border-indigo-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Active Customers</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {portfolioStats.totalCustomers}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-600">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Deployed</p>
                  <p className="text-2xl font-bold text-emerald-900">
                    {formatCurrency(portfolioStats.totalDeployed)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Avg Health Score</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {portfolioStats.avgHealthScore}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Pipeline Value</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {formatCurrency(portfolioStats.opportunityValue)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customers */}
        <div className="space-y-6">
          {customers.map((customer) => {
            const healthColor = getHealthScoreColor(customer.healthScore);
            return (
              <Card
                key={customer.id}
                className="border-2 border-slate-200 transition-all hover:border-indigo-300 hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-2 flex items-center gap-3">
                        <CardTitle className="text-xl">
                          {customer.businessName}
                        </CardTitle>
                        <span
                          className={`bg-gradient-to-r px-3 py-1 ${healthColor} flex items-center gap-1 rounded-full text-xs font-bold text-white`}
                        >
                          {customer.trend === "up" && (
                            <ArrowUpRight className="h-3 w-3" />
                          )}
                          {customer.trend === "down" && (
                            <ArrowDownRight className="h-3 w-3" />
                          )}
                          Health: {customer.healthScore}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                        <span>{customer.id}</span>
                        <span>Owner: {customer.owner}</span>
                        <span>Loan: {formatCurrency(customer.loanAmount)}</span>
                        <span>Since: {formatDate(customer.loanDate)}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1 border-indigo-300 text-indigo-700 hover:bg-indigo-50"
                    >
                      Customer Detail
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 lg:grid-cols-3">
                    {/* Integrations & Docs */}
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-slate-900">
                        Integration Status
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-emerald-600" />
                            <span className="text-sm font-medium text-slate-900">
                              {customer.integrations.erp.system}
                            </span>
                          </div>
                          <span className="text-xs text-slate-600">
                            {formatDate(customer.integrations.erp.lastSync)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-emerald-600" />
                            <span className="text-sm font-medium text-slate-900">
                              {customer.integrations.bank.system}
                            </span>
                          </div>
                          <span className="text-xs text-slate-600">
                            {formatDate(customer.integrations.bank.lastSync)}
                          </span>
                        </div>
                      </div>

                      <h4 className="mb-2 mt-4 text-sm font-semibold text-slate-900">
                        Documents
                      </h4>
                      <div className="space-y-1 text-xs text-slate-700">
                        {Object.entries(customer.documents).map(
                          ([key, doc]) => (
                            <div key={key} className="flex items-center gap-2">
                              <CheckCircle className="h-3 w-3 text-indigo-600" />
                              <span className="capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}
                              </span>
                              <span className="text-slate-500">
                                • {formatDate(doc.date)}
                              </span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Metrics */}
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-slate-900">
                        Key Financial Metrics
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        <MetricTile
                          label="ROE"
                          value={formatPercent(customer.metrics.roe)}
                          bg="bg-blue-50"
                          border="border-blue-200"
                        />
                        <MetricTile
                          label="ROA"
                          value={formatPercent(customer.metrics.roa)}
                          bg="bg-indigo-50"
                          border="border-indigo-200"
                        />
                        <MetricTile
                          label="RNOA"
                          value={formatPercent(customer.metrics.rnoa)}
                          bg="bg-purple-50"
                          border="border-purple-200"
                        />
                        <MetricTile
                          label="NOPAT"
                          value={formatCurrency(customer.metrics.nopat)}
                          bg="bg-emerald-50"
                          border="border-emerald-200"
                        />
                        <MetricTile
                          label="Working Cap"
                          value={formatCurrency(
                            customer.metrics.workingCapital,
                          )}
                          bg="bg-slate-50"
                          border="border-slate-200"
                        />
                        <MetricTile
                          label="Current Ratio"
                          value={customer.metrics.currentRatio.toFixed(2)}
                          bg="bg-amber-50"
                          border="border-amber-200"
                        />
                      </div>
                    </div>

                    {/* AI Investment Analysis */}
                    <div>
                      <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        AI Investment Analysis
                      </h4>
                      <div className="space-y-4">
                        {customer.opportunities.map((opp) => {
                          const config = getOpportunityConfig(opp.type);
                          const Icon = config.icon;
                          const scoreColor =
                            opp.score >= 90
                              ? "text-emerald-600"
                              : opp.score >= 80
                                ? "text-blue-600"
                                : "text-amber-600";

                          return (
                            <Card
                              key={`${customer.id}-${config.label}-${opp.amount}`}
                              className="border-2 border-slate-200 transition-all hover:border-indigo-300"
                            >
                              <CardContent className="space-y-3 p-4">
                                <div className="flex items-start justify-between gap-3">
                                  <div
                                    className={`h-8 w-8 bg-gradient-to-br ${config.color} flex items-center justify-center rounded-lg`}
                                  >
                                    <Icon className="h-4 w-4 text-white" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-sm font-bold text-slate-900">
                                      {config.label}
                                    </p>
                                    <p className="text-xs text-slate-600">
                                      {formatCurrency(opp.amount)}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <div
                                      className={`text-2xl font-bold ${scoreColor}`}
                                    >
                                      {opp.score}
                                    </div>
                                    <p className="text-xs text-slate-500">
                                      AI Score
                                    </p>
                                  </div>
                                </div>

                                <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-xs text-slate-700">
                                  {opp.reasoning.summary}
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs">
                                  <div className="space-y-1">
                                    <p className="font-semibold text-emerald-900">
                                      Strengths
                                    </p>
                                    <ul className="space-y-0.5">
                                      {opp.reasoning.strengths.map(
                                        (strength) => (
                                          <li
                                            key={strength}
                                            className="flex items-start gap-1 text-slate-700"
                                          >
                                            <CheckCircle className="mt-0.5 h-3 w-3 flex-shrink-0 text-emerald-600" />
                                            <span>{strength}</span>
                                          </li>
                                        ),
                                      )}
                                    </ul>
                                  </div>
                                  <div className="space-y-1">
                                    <p className="font-semibold text-amber-900">
                                      Risks
                                    </p>
                                    <ul className="space-y-0.5">
                                      {opp.reasoning.risks.map((risk) => (
                                        <li
                                          key={risk}
                                          className="flex items-start gap-1 text-slate-700"
                                        >
                                          <AlertCircle className="mt-0.5 h-3 w-3 flex-shrink-0 text-amber-600" />
                                          <span>{risk}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>

                                <div className="flex flex-wrap gap-1 text-xs">
                                  {opp.reasoning.dataPoints.map((point) => (
                                    <span
                                      key={point}
                                      className="rounded-full bg-blue-100 px-2 py-0.5 text-blue-900"
                                    >
                                      {point}
                                    </span>
                                  ))}
                                </div>

                                <div className="rounded-lg border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-2 text-xs text-slate-700">
                                  {opp.reasoning.recommendation}
                                </div>

                                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs">
                                  <span className="text-slate-700">
                                    AI Confidence
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                                      <div
                                        className={
                                          "h-full " +
                                          (opp.aiConfidence >= 85
                                            ? "bg-emerald-500"
                                            : opp.aiConfidence >= 75
                                              ? "bg-blue-500"
                                              : "bg-amber-500")
                                        }
                                        style={{
                                          width: `${opp.aiConfidence}%`,
                                        }}
                                      />
                                    </div>
                                    <span className="font-bold text-slate-900">
                                      {opp.aiConfidence}%
                                    </span>
                                  </div>
                                </div>

                                <Button
                                  size="sm"
                                  className={`w-full bg-gradient-to-r ${config.color} text-white hover:opacity-90`}
                                >
                                  <Target className="mr-2 h-4 w-4" />
                                  Structure {config.label}
                                </Button>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Collaboration Snapshot */}
                  <div className="mt-6 rounded-xl border-2 border-slate-200 bg-slate-50 p-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                          <StickyNote className="h-4 w-4 text-indigo-600" />
                          Recent Notes
                        </h4>
                        <div className="max-h-40 space-y-2 overflow-y-auto text-xs">
                          {customer.collaboration.notes.map((note) => (
                            <div
                              key={note.id}
                              className="rounded-lg border border-indigo-200 bg-white p-2"
                            >
                              <div className="mb-1 flex items-center justify-between">
                                <span className="font-semibold text-slate-900">
                                  {note.author}
                                </span>
                                <span className="text-slate-500">
                                  {new Date(note.timestamp).toLocaleDateString(
                                    "en-US",
                                    {
                                      month: "short",
                                      day: "numeric",
                                    },
                                  )}
                                </span>
                              </div>
                              <p className="text-slate-700">{note.content}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                          <ListTodo className="h-4 w-4 text-blue-600" />
                          Tasks
                        </h4>
                        <div className="max-h-40 space-y-2 overflow-y-auto text-xs">
                          {customer.collaboration.tasks.map((task) => (
                            <div
                              key={task.id}
                              className={`rounded-lg border p-2 ${getTaskStatusClasses(task.status)}`}
                            >
                              <div className="mb-1 flex items-start justify-between">
                                <span className="font-semibold">
                                  {task.title}
                                </span>
                                <span
                                  className={`text-xs font-semibold ${getPriorityColor(
                                    task.priority,
                                  )}`}
                                >
                                  {task.priority}
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>{task.assignedTo}</span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {new Date(task.dueDate).toLocaleDateString(
                                    "en-US",
                                    {
                                      month: "short",
                                      day: "numeric",
                                    },
                                  )}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                          <MessageSquare className="h-4 w-4 text-purple-600" />
                          Discussions
                        </h4>
                        <div className="max-h-40 space-y-2 overflow-y-auto text-xs">
                          {customer.collaboration.discussions.map(
                            (discussion) => (
                              <div
                                key={discussion.id}
                                className="rounded-lg border border-purple-200 bg-white p-2"
                              >
                                <div className="mb-1 flex items-center justify-between">
                                  <span className="font-semibold text-slate-900">
                                    {discussion.author}
                                  </span>
                                  <span className="text-slate-500">
                                    {new Date(
                                      discussion.timestamp,
                                    ).toLocaleTimeString("en-US", {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </span>
                                </div>
                                <p className="text-slate-700">
                                  {discussion.content}
                                </p>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MetricTile(props: {
  label: string;
  value: string;
  bg: string;
  border: string;
}) {
  const { label, value, bg, border } = props;
  return (
    <div className={`rounded-lg border p-2 ${bg} ${border}`}>
      <p className="mb-1 text-xs text-slate-600">{label}</p>
      <p className="text-lg font-bold text-slate-900">{value}</p>
    </div>
  );
}

export const Default: Story = {
  render: () => <AdvisorLaunchpadLayout />,
};
