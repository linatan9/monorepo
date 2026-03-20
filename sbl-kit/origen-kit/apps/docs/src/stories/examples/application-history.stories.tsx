import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
} from "@origen-kit/ui";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle,
  Clock,
  DollarSign,
  Download,
  Eye,
  FileText,
  TrendingUp,
  XCircle,
} from "lucide-react";

type ApplicationStatus = "under_review" | "approved" | "funded" | "declined";

type Application = {
  id: string;
  type: string;
  amount: number;
  dateSubmitted: string;
  status: ApplicationStatus;
  outcome: "approved" | "declined" | null;
  lbsScore: number;
  advisor: string;
  estimatedDecision?: string;
  decisionDate?: string;
  fundedDate?: string;
  fundedAmount?: number;
  declineReason?: string;
};

const applications: Application[] = [
  {
    id: "APP-2025-001",
    type: "SBA 7(a) Loan",
    amount: 250000,
    dateSubmitted: "2025-01-10",
    status: "under_review",
    outcome: null,
    lbsScore: 85,
    advisor: "Michael Chen",
    estimatedDecision: "2025-01-25",
  },
  {
    id: "APP-2024-089",
    type: "Conventional Business Loan",
    amount: 150000,
    dateSubmitted: "2024-12-05",
    status: "approved",
    outcome: "approved",
    lbsScore: 82,
    advisor: "Sarah Williams",
    decisionDate: "2024-12-18",
    fundedDate: "2024-12-22",
    fundedAmount: 150000,
  },
  {
    id: "APP-2024-067",
    type: "Equipment Financing",
    amount: 75000,
    dateSubmitted: "2024-10-15",
    status: "funded",
    outcome: "approved",
    lbsScore: 78,
    advisor: "Michael Chen",
    decisionDate: "2024-10-28",
    fundedDate: "2024-11-05",
    fundedAmount: 75000,
  },
  {
    id: "APP-2024-045",
    type: "Working Capital Loan",
    amount: 50000,
    dateSubmitted: "2024-08-20",
    status: "declined",
    outcome: "declined",
    lbsScore: 62,
    advisor: "Sarah Williams",
    decisionDate: "2024-09-03",
    declineReason: "Insufficient revenue history",
  },
  {
    id: "APP-2024-023",
    type: "SBA 7(a) Loan",
    amount: 200000,
    dateSubmitted: "2024-06-10",
    status: "funded",
    outcome: "approved",
    lbsScore: 80,
    advisor: "Michael Chen",
    decisionDate: "2024-06-25",
    fundedDate: "2024-07-02",
    fundedAmount: 200000,
  },
] as const;

const statusConfig: Record<
  ApplicationStatus,
  {
    label: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    color: string;
    bg: string;
    border: string;
  }
> = {
  under_review: {
    label: "Under Review",
    icon: Clock,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  funded: {
    label: "Funded",
    icon: CheckCircle,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  declined: {
    label: "Declined",
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
  },
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

const stats = {
  total: applications.length,
  approved: applications.filter((app) => app.outcome === "approved").length,
  pending: applications.filter((app) => app.status === "under_review").length,
  totalFunded: applications
    .filter((app) => app.fundedAmount)
    .reduce((sum, app) => sum + (app.fundedAmount ?? 0), 0),
};

const meta: Meta = {
  title: "Examples/Application History",
  parameters: {
    docs: {
      description: {
        component:
          "An Application History page rebuilt to match the prototype layout, showing past loan decisions in a card-based list.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function ApplicationHistoryLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Application History
              </h1>
              <p className="text-sm text-slate-600">
                View all your past loan applications
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Stats Overview */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-2xl border-2 border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Applications</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {stats.total}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-2 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-600">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Approved</p>
                  <p className="text-2xl font-bold text-emerald-900">
                    {stats.approved}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-2 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Pending Review</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {stats.pending}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-2 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Funded</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {formatCurrency(stats.totalFunded)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters (static appearance only) */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Button
            size="sm"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
          >
            All ({applications.length})
          </Button>
          <Button size="sm" variant="outline">
            Under Review (
            {applications.filter((a) => a.status === "under_review").length})
          </Button>
          <Button size="sm" variant="outline">
            Funded ({applications.filter((a) => a.status === "funded").length})
          </Button>
          <Button size="sm" variant="outline">
            Approved (
            {applications.filter((a) => a.status === "approved").length})
          </Button>
          <Button size="sm" variant="outline">
            Declined (
            {applications.filter((a) => a.status === "declined").length})
          </Button>
        </div>

        {/* Application Cards */}
        <div className="space-y-4">
          {applications.map((app) => {
            const config = statusConfig[app.status];
            const StatusIcon = config.icon;

            return (
              <Card
                key={app.id}
                className={`rounded-2xl border-2 transition-shadow hover:shadow-lg ${config.border}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <CardTitle className="text-xl">{app.type}</CardTitle>
                        <span
                          className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${config.bg} ${config.color}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {config.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <FileText className="h-4 w-4" />
                          {app.id}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Submitted{" "}
                          {new Date(app.dateSubmitted).toLocaleDateString(
                            "en-US",
                            { year: "numeric", month: "short", day: "numeric" },
                          )}
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          LBS Score: {app.lbsScore}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-slate-900">
                        {formatCurrency(app.amount)}
                      </p>
                      <p className="text-sm text-slate-600">Requested</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="mb-1 text-xs text-slate-500">Advisor</p>
                      <p className="text-sm font-semibold text-slate-900">
                        {app.advisor}
                      </p>
                    </div>
                    {app.decisionDate && (
                      <div>
                        <p className="mb-1 text-xs text-slate-500">
                          Decision Date
                        </p>
                        <p className="text-sm font-semibold text-slate-900">
                          {new Date(app.decisionDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                      </div>
                    )}
                    {app.fundedDate && (
                      <div>
                        <p className="mb-1 text-xs text-slate-500">
                          Funded Date
                        </p>
                        <p className="text-sm font-semibold text-emerald-700">
                          {new Date(app.fundedDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                      </div>
                    )}
                    {app.fundedAmount && (
                      <div>
                        <p className="mb-1 text-xs text-slate-500">
                          Funded Amount
                        </p>
                        <p className="text-sm font-semibold text-emerald-700">
                          {formatCurrency(app.fundedAmount)}
                        </p>
                      </div>
                    )}
                    {app.estimatedDecision && (
                      <div>
                        <p className="mb-1 text-xs text-slate-500">
                          Est. Decision
                        </p>
                        <p className="text-sm font-semibold text-blue-700">
                          {new Date(app.estimatedDecision).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                      </div>
                    )}
                    {app.declineReason && (
                      <div className="sm:col-span-2">
                        <p className="mb-1 text-xs text-slate-500">
                          Decline Reason
                        </p>
                        <p className="text-sm font-semibold text-red-700">
                          {app.declineReason}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download Documents
                    </Button>
                    {app.status === "under_review" && (
                      <Button
                        size="sm"
                        className="gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                      >
                        <Clock className="h-4 w-4" />
                        Track Progress
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty state never shown (kept for parity with prototype) */}
        {applications.length === 0 && (
          <Card className="rounded-2xl border-2 border-slate-200">
            <CardContent className="p-12 text-center">
              <AlertCircle className="mx-auto mb-4 h-16 w-16 text-slate-300" />
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                No applications found
              </h3>
              <p className="text-slate-600">
                No applications match the selected filter.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => <ApplicationHistoryLayout />,
};
