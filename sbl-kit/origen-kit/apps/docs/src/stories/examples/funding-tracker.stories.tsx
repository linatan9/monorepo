import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardContent, Button, Progress } from "@origen-kit/ui";
import {
  AlertCircle,
  Award,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  Loader2,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Zap,
  Search,
  ArrowLeft,
} from "lucide-react";

const loanApplication = {
  id: "APP-2024-001",
  type: "SBA 7(a) Loan",
  amount: "$250,000",
  applicant: "Dizzion Systems Inc.",
  submittedDate: "Jan 15, 2024",
  estimatedFunding: "Feb 20, 2024",
  lbsScore: 85,
} as const;

type StageStatus = "completed" | "in_progress" | "pending";

type FundingStage = {
  id: number;
  name: string;
  shortName: string;
  status: StageStatus;
  completedDate?: string | null;
  estimatedDuration: string;
  estimatedCompletion?: string | null;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: "emerald" | "blue" | "indigo" | "purple" | "green" | "amber";
  progress?: number;
  aiInsight?: string | null;
  pendingActions: {
    action: string;
    dueDate: string;
    priority: "high" | "medium" | "low";
    description: string;
  }[];
};

const fundingStages: FundingStage[] = [
  {
    id: 1,
    name: "Application Submitted",
    shortName: "Submitted",
    status: "completed",
    completedDate: "Jan 15, 2024",
    estimatedDuration: "Same day",
    description:
      "Your loan application has been successfully submitted and is now in our system.",
    icon: FileText,
    color: "emerald",
    pendingActions: [],
    aiInsight:
      "Your application was complete with all required documents, enabling immediate processing.",
  },
  {
    id: 2,
    name: "Document Verification",
    shortName: "Verification",
    status: "completed",
    completedDate: "Jan 18, 2024",
    estimatedDuration: "2-3 days",
    description:
      "Our team is verifying all submitted documents and financial information.",
    icon: Search,
    color: "blue",
    pendingActions: [],
    aiInsight:
      "All documents were verified ahead of schedule. Your comprehensive documentation expedited this process by 1 day.",
  },
  {
    id: 3,
    name: "Underwriting Review",
    shortName: "Underwriting",
    status: "in_progress",
    progress: 65,
    completedDate: null,
    estimatedDuration: "5-7 days",
    estimatedCompletion: "Jan 28, 2024",
    description:
      "Your application is being thoroughly reviewed by our underwriting team.",
    icon: TrendingUp,
    color: "indigo",
    pendingActions: [
      {
        action: "Provide updated P&L statement",
        dueDate: "Jan 26, 2024",
        priority: "high",
        description:
          "Please upload your most recent profit & loss statement (within last 30 days)",
      },
    ],
    aiInsight:
      "Your strong LBS score of 85 has prioritized your application. The underwriter is currently reviewing your cash flow projections and may request clarification on Q4 revenue.",
  },
  {
    id: 4,
    name: "Credit Committee Review",
    shortName: "Credit Review",
    status: "pending",
    completedDate: null,
    estimatedDuration: "3-5 days",
    estimatedCompletion: "Feb 2, 2024",
    description:
      "Senior credit committee will review and approve the underwriting recommendation.",
    icon: Award,
    color: "purple",
    pendingActions: [],
    aiInsight: null,
  },
  {
    id: 5,
    name: "Final Approval",
    shortName: "Approval",
    status: "pending",
    completedDate: null,
    estimatedDuration: "1-2 days",
    estimatedCompletion: "Feb 5, 2024",
    description: "Final approval signatures and loan terms finalization.",
    icon: CheckCircle,
    color: "green",
    pendingActions: [],
    aiInsight: null,
  },
  {
    id: 6,
    name: "Closing & Documentation",
    shortName: "Closing",
    status: "pending",
    completedDate: null,
    estimatedDuration: "3-5 days",
    estimatedCompletion: "Feb 10, 2024",
    description:
      "Sign final loan documents and complete all closing requirements.",
    icon: FileText,
    color: "amber",
    pendingActions: [],
    aiInsight: null,
  },
  {
    id: 7,
    name: "Funds Disbursement",
    shortName: "Funding",
    status: "pending",
    completedDate: null,
    estimatedDuration: "1-3 days",
    estimatedCompletion: "Feb 20, 2024",
    description:
      "Loan funds will be transferred to your designated business account.",
    icon: DollarSign,
    color: "green",
    pendingActions: [],
    aiInsight: null,
  },
];

const getStatusClasses = (status: StageStatus) => {
  switch (status) {
    case "completed":
      return {
        badge: "bg-emerald-100 text-emerald-700 border-emerald-300",
        iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
        iconBorder: "border-emerald-400",
      };
    case "in_progress":
      return {
        badge: "bg-indigo-100 text-indigo-700 border-indigo-300",
        iconBg: "bg-gradient-to-br from-indigo-500 to-purple-600",
        iconBorder: "border-indigo-400",
      };
    default:
      return {
        badge: "bg-slate-100 text-slate-500 border-slate-300",
        iconBg: "bg-slate-200",
        iconBorder: "border-slate-300",
      };
  }
};

const meta: Meta = {
  title: "Examples/Funding Tracker",
  parameters: {
    docs: {
      description: {
        component:
          "A Funding Tracker page rebuilt to match the prototype layout, showing a vertical funding timeline and at-a-glance status.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function FundingTrackerLayout() {
  const completedCount = fundingStages.filter(
    (stage) => stage.status === "completed",
  ).length;
  const totalCount = fundingStages.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  const anyPendingActions = fundingStages.some(
    (stage) => stage.pendingActions.length > 0,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/70 shadow-sm backdrop-blur-2xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl hover:bg-indigo-50"
              >
                <ArrowLeft className="h-5 w-5 text-slate-700" />
              </Button>
              <div>
                <h1 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
                  Funding Tracker
                </h1>
                <p className="text-sm text-slate-500">
                  Real-time application status
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 px-4 py-2">
                <div className="text-xs text-slate-600">Application ID</div>
                <div className="text-sm font-bold text-slate-900">
                  {loanApplication.id}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Application Overview */}
        <div className="mb-8">
          <Card className="overflow-hidden rounded-3xl border-2 border-indigo-200 shadow-xl">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 text-white">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    <span className="text-sm font-semibold opacity-90">
                      {loanApplication.applicant}
                    </span>
                  </div>
                  <h2 className="mb-2 text-3xl font-bold">
                    {loanApplication.type}
                  </h2>
                  <p className="text-lg opacity-90">
                    Loan Amount: {loanApplication.amount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/30 bg-white/20 p-4 backdrop-blur-xl">
                  <div className="mb-1 text-sm opacity-90">
                    Overall Progress
                  </div>
                  <div className="mb-2 text-4xl font-bold">
                    {completedCount}/{totalCount}
                  </div>
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-white/30">
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">Submitted</div>
                    <div className="font-semibold text-slate-900">
                      {loanApplication.submittedDate}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-600">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">Est. Funding</div>
                    <div className="font-semibold text-slate-900">
                      {loanApplication.estimatedFunding}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-green-600">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">LBS Score</div>
                    <div className="font-semibold text-slate-900">
                      {loanApplication.lbsScore}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Actions Alert */}
        {anyPendingActions && (
          <div className="mb-8">
            <Card className="rounded-2xl border-2 border-amber-300">
              <CardContent className="p-0">
                <div className="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600">
                      <AlertCircle className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 text-lg font-bold text-slate-900">
                        Action Required
                      </h3>
                      {fundingStages
                        .filter((stage) => stage.pendingActions.length > 0)
                        .map((stage) => (
                          <div key={stage.id}>
                            {stage.pendingActions.map((action) => (
                              <div
                                key={action.action}
                                className="mb-3 last:mb-0"
                              >
                                <div className="mb-2 flex items-start justify-between">
                                  <div>
                                    <p className="font-semibold text-slate-900">
                                      {action.action}
                                    </p>
                                    <p className="text-sm text-slate-600">
                                      {action.description}
                                    </p>
                                  </div>
                                  <span className="ml-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                                    Due: {action.dueDate}
                                  </span>
                                </div>
                                <Button
                                  variant="outline"
                                  className="border-amber-400 bg-white text-amber-700 hover:bg-amber-50"
                                >
                                  <FileText className="mr-2 h-4 w-4" />
                                  Upload Document
                                </Button>
                              </div>
                            ))}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Timeline Progress */}
        <div className="mb-8">
          <Card className="rounded-3xl border-2 border-slate-200 shadow-lg">
            <CardContent className="p-8">
              <h3 className="mb-8 text-2xl font-bold text-slate-900">
                Funding Timeline
              </h3>

              <div className="relative">
                <div className="absolute bottom-0 left-6 top-0 w-0.5 bg-slate-200" />
                <div
                  className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-indigo-600 to-purple-600"
                  style={{ height: `${progressPercentage}%` }}
                />

                <div className="space-y-8">
                  {fundingStages.map((stage) => {
                    const IconComponent = stage.icon;
                    const statusClasses = getStatusClasses(stage.status);

                    const statusLabel =
                      stage.status === "completed"
                        ? "Completed"
                        : stage.status === "in_progress"
                          ? "In Progress"
                          : "Pending";

                    const dateLabel =
                      stage.completedDate ?? stage.estimatedCompletion ?? "TBD";

                    return (
                      <div key={stage.id} className="relative flex gap-4 pl-16">
                        <div className="absolute left-0 top-5">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-lg ${statusClasses.iconBorder} ${statusClasses.iconBg}`}
                          >
                            {stage.status === "completed" && (
                              <CheckCircle className="h-6 w-6 text-white" />
                            )}
                            {stage.status === "in_progress" && (
                              <Loader2 className="h-6 w-6 text-white" />
                            )}
                            {stage.status === "pending" && (
                              <IconComponent className="h-6 w-6 text-slate-800" />
                            )}
                          </div>
                        </div>
                        <Card
                          className={`flex-1 cursor-default rounded-2xl border-2 ${
                            stage.status === "in_progress"
                              ? "border-indigo-300 bg-gradient-to-br from-indigo-50 to-purple-50"
                              : "border-slate-200 bg-white"
                          }`}
                        >
                          <CardContent className="p-6">
                            <div className="mb-3 flex items-start justify-between">
                              <div className="flex-1">
                                <div className="mb-2 flex items-center gap-3">
                                  <h4 className="text-xl font-bold text-slate-900">
                                    {stage.name}
                                  </h4>
                                  <span
                                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses.badge}`}
                                  >
                                    {statusLabel}
                                  </span>
                                </div>
                                <p className="text-sm text-slate-600">
                                  {stage.description}
                                </p>
                              </div>
                              <div className="ml-4 text-right">
                                <div className="mb-1 text-xs text-slate-500">
                                  {stage.status === "completed" &&
                                    stage.completedDate &&
                                    "Completed"}
                                  {stage.status === "in_progress" &&
                                    stage.estimatedCompletion &&
                                    "Est. Complete"}
                                  {stage.status === "pending" &&
                                    stage.estimatedCompletion &&
                                    "Est. Start"}
                                </div>
                                <div className="text-sm font-semibold text-slate-900">
                                  {dateLabel}
                                </div>
                                <div className="mt-1 text-xs text-slate-500">
                                  ({stage.estimatedDuration})
                                </div>
                              </div>
                            </div>

                            {stage.status === "in_progress" &&
                              stage.progress !== undefined && (
                                <div className="mb-4">
                                  <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
                                    <span>Progress</span>
                                    <span className="font-semibold">
                                      {stage.progress}%
                                    </span>
                                  </div>
                                  <Progress value={stage.progress} />
                                </div>
                              )}

                            {stage.aiInsight && (
                              <div className="mt-4 rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-4">
                                <div className="flex items-start gap-3">
                                  <Sparkles className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-600" />
                                  <div>
                                    <p className="mb-1 text-xs font-semibold text-purple-900">
                                      AI Insight
                                    </p>
                                    <p className="text-sm text-slate-700">
                                      {stage.aiInsight}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Help Section */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-bold text-slate-900">
                    Questions?
                  </h3>
                  <p className="mb-4 text-sm text-slate-600">
                    Your advisor Michael Chen is available to help with any
                    questions about your application status.
                  </p>
                  <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Message Advisor
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-600">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-bold text-slate-900">
                    Speed Up Your Funding
                  </h3>
                  <p className="mb-4 text-sm text-slate-600">
                    Complete pending actions quickly and respond to requests
                    promptly to accelerate your timeline.
                  </p>
                  <Button
                    variant="outline"
                    className="border-purple-300 text-purple-700 hover:bg-purple-50"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    View Tips
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => <FundingTrackerLayout />,
};
