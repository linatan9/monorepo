import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  MessageSquare,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Progress,
} from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Client Portal",
  parameters: {
    docs: {
      description: {
        component:
          "A client-facing loan portal inspired by the prototype: application cards, status chips, overview progress, and messaging/documents tabs.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

type StatusKey =
  | "NEW"
  | "DOCUMENTS"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "FUNDED"
  | "DECLINED";

type StatusConfig = {
  label: string;
  classes: string;
  icon: React.ComponentType<{ className?: string }>;
};

const statusConfig: Record<StatusKey, StatusConfig> = {
  NEW: {
    label: "New",
    classes: "bg-slate-100 text-slate-700",
    icon: FileText,
  },
  DOCUMENTS: {
    label: "Documents Pending",
    classes: "bg-amber-100 text-amber-700",
    icon: AlertCircle,
  },
  UNDER_REVIEW: {
    label: "Under Review",
    classes: "bg-purple-100 text-purple-700",
    icon: Clock,
  },
  APPROVED: {
    label: "Approved",
    classes: "bg-emerald-100 text-emerald-700",
    icon: CheckCircle,
  },
  FUNDED: {
    label: "Funded",
    classes: "bg-green-100 text-green-700",
    icon: CheckCircle,
  },
  DECLINED: {
    label: "Declined",
    classes: "bg-red-100 text-red-700",
    icon: AlertCircle,
  },
};

type Application = {
  id: string;
  businessName: string;
  loanAmount: number;
  loanType: string;
  status: StatusKey;
  submittedDate: string;
  industry: string;
  timeInBusiness: string;
  annualRevenue: number;
  ein: string;
};

const applications: Application[] = [
  {
    id: "APP-2024-001",
    businessName: "Acme Corporation LLC",
    loanAmount: 250_000,
    loanType: "SBA 7(a)",
    status: "UNDER_REVIEW",
    submittedDate: "2024-01-15",
    industry: "Technology",
    timeInBusiness: "5+ years",
    annualRevenue: 1_200_000,
    ein: "12-3456789",
  },
  {
    id: "APP-2024-002",
    businessName: "Green Valley Foods Inc.",
    loanAmount: 150_000,
    loanType: "Working Capital",
    status: "DOCUMENTS",
    submittedDate: "2024-02-01",
    industry: "Food & Beverage",
    timeInBusiness: "3-5 years",
    annualRevenue: 850_000,
    ein: "98-7654321",
  },
];

function getStatusProgress(status: StatusKey): number {
  const progress: Record<StatusKey, number> = {
    NEW: 20,
    DOCUMENTS: 40,
    UNDER_REVIEW: 60,
    APPROVED: 80,
    FUNDED: 100,
    DECLINED: 0,
  };
  return progress[status] ?? 0;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ClientPortalLayout() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "messages" | "documents"
  >("overview");

  const selectedApp =
    applications.find((app) => app.id === selectedId) ??
    applications[0] ??
    null;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        {/* Header */}
        <header>
          <h1 className="mb-1 text-3xl font-bold text-slate-900">
            My Loan Applications
          </h1>
          <p className="text-slate-600">
            Track your application status and manage messages and documents.
          </p>
        </header>

        {/* Application cards */}
        {applications.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {applications.map((app) => {
              const config = statusConfig[app.status];
              const Icon = config.icon;
              const isSelected = selectedApp?.id === app.id;

              return (
                <Card
                  key={app.id}
                  className={`cursor-pointer border-2 transition-all ${
                    isSelected
                      ? "border-indigo-300 shadow-lg"
                      : "border-slate-200 hover:border-indigo-200 hover:shadow-md"
                  }`}
                  onClick={() => setSelectedId(app.id)}
                >
                  <CardContent className="space-y-3 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="mb-1 text-xs text-slate-500">{app.id}</p>
                        <h3 className="text-lg font-bold text-slate-900">
                          {app.businessName}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {app.loanType} • {formatCurrency(app.loanAmount)}
                        </p>
                      </div>
                      <span
                        className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${config.classes}`}
                      >
                        <Icon className="h-4 w-4" />
                        {config.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Submitted {formatDate(app.submittedDate)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Details area */}
        {selectedApp ? (
          <section className="space-y-4">
            <Button
              variant="outline"
              size="sm"
              className="mb-1"
              onClick={() => setSelectedId(null)}
            >
              ← Back to all applications
            </Button>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-slate-200">
              <TabButton
                label="Overview"
                icon={FileText}
                active={activeTab === "overview"}
                onClick={() => setActiveTab("overview")}
              />
              <TabButton
                label="Messages"
                icon={MessageSquare}
                active={activeTab === "messages"}
                onClick={() => setActiveTab("messages")}
              />
              <TabButton
                label="Documents"
                icon={FileText}
                active={activeTab === "documents"}
                onClick={() => setActiveTab("documents")}
              />
            </div>

            {activeTab === "overview" && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card className="border-2 border-indigo-100">
                  <CardHeader>
                    <CardTitle>Application Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="mb-2 text-sm text-slate-600">
                        Current status:{" "}
                        <span className="font-semibold">
                          {statusConfig[selectedApp.status].label}
                        </span>
                      </p>
                      <Progress
                        value={getStatusProgress(selectedApp.status)}
                        className="h-2 bg-slate-200"
                      />
                      <div className="mt-2 flex justify-between text-xs text-slate-500">
                        <span>New</span>
                        <span>Documents</span>
                        <span>Review</span>
                        <span>Approved</span>
                        <span>Funded</span>
                      </div>
                    </div>

                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <StatusTile
                        label="Loan Amount"
                        value={formatCurrency(selectedApp.loanAmount)}
                      />
                      <StatusTile
                        label="Loan Type"
                        value={selectedApp.loanType}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Business Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="grid grid-cols-2 gap-3">
                      <StatusTile
                        label="Industry"
                        value={selectedApp.industry}
                      />
                      <StatusTile
                        label="Years in Business"
                        value={selectedApp.timeInBusiness}
                      />
                      <StatusTile
                        label="Annual Revenue"
                        value={formatCurrency(selectedApp.annualRevenue)}
                      />
                      <StatusTile label="EIN" value={selectedApp.ein} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "messages" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Messages (example layout)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">
                    In the live app this section would embed an application
                    messaging thread between the client and the lending team.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <p className="mb-1 text-xs text-slate-500">
                        Advisor • Today, 9:12 AM
                      </p>
                      <p className="text-slate-800">
                        We&apos;re reviewing your Q4 financials and may reach
                        out if we need clarification.
                      </p>
                    </div>
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-right">
                      <p className="mb-1 text-xs text-slate-500">
                        You • Today, 9:27 AM
                      </p>
                      <p className="text-slate-800">
                        Thanks – let me know if you need any updated docs.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a message…"
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <Button size="sm">
                      <MessageSquare className="mr-1 h-4 w-4" />
                      Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "documents" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Documents (example layout)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">
                    This section mirrors the document sharing experience from
                    the prototype: a list of requested items and upload status.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-600" />
                        <span>Most recent P&amp;L statement</span>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                        Uploaded
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-600" />
                        <span>Updated revenue projections</span>
                      </div>
                      <Button size="sm" variant="outline">
                        Upload
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </section>
        ) : (
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <FileText className="mx-auto mb-2 h-12 w-12 text-slate-300" />
              <h3 className="text-lg font-bold text-slate-900">
                No applications selected
              </h3>
              <p className="text-sm text-slate-600">
                Choose an application from the list above to view its details.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function TabButton(props: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
  onClick: () => void;
}) {
  const { label, icon: Icon, active, onClick } = props;
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
        active
          ? "border-indigo-600 text-indigo-600"
          : "border-transparent text-slate-600 hover:text-slate-900"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function StatusTile(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="mb-1 text-xs text-slate-600">{label}</p>
      <p className="font-semibold text-slate-900">{value}</p>
    </div>
  );
}

export const Default: Story = {
  render: () => <ClientPortalLayout />,
};
