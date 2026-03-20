import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  FileText,
  MapPin,
  Mail,
  Percent,
  Phone,
  RefreshCw,
  TrendingUp,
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
  title: "Examples/Loan Details",
  parameters: {
    docs: {
      description: {
        component:
          "A loan details view rebuilt with Origen Kit: overview stats, progress bar, payment tiles, recent payments table, and company/quick action sidebar.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

const loanInfo = {
  loanType: "SBA 7(a)",
  loanAmount: 250_000,
  interestRate: 12.25,
  monthlyPayment: 2_500,
  remainingBalance: 235_000,
  interestPaidToDate: 18_500,
  nextPaymentDate: "2025-01-15",
  lastPaymentDate: "2024-12-15",
  lastPaymentAmount: 2_500,
  payoffAmount: 237_500,
  applicationDate: "2024-06-15",
  fundedDate: "2024-08-01",
  loanTerm: "120 months",
  accountNumber: "SBA-2024-7A-001",
  paymentsRemaining: 115,
  paymentsMade: 5,
};

const companyInfo = {
  businessName: "Acme Corporation LLC",
  entityType: "Limited Liability Company",
  address: "123 Main Street, Suite 400, New York, NY 10001",
  phone: "(555) 123-4567",
  email: "contact@acmecorp.com",
  ein: "12-3456789",
};

type PaymentRow = {
  date: string;
  amount: number;
  principal: number;
  interest: number;
  balance: number;
};

const recentPayments: PaymentRow[] = [
  {
    date: "2024-12-15",
    amount: 2_500,
    principal: 1_850,
    interest: 650,
    balance: 235_000,
  },
  {
    date: "2024-11-15",
    amount: 2_500,
    principal: 1_835,
    interest: 665,
    balance: 236_850,
  },
  {
    date: "2024-10-15",
    amount: 2_500,
    principal: 1_820,
    interest: 680,
    balance: 238_685,
  },
  {
    date: "2024-09-15",
    amount: 2_500,
    principal: 1_805,
    interest: 695,
    balance: 240_505,
  },
  {
    date: "2024-08-15",
    amount: 2_500,
    principal: 1_790,
    interest: 710,
    balance: 242_310,
  },
];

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
    month: "long",
    day: "numeric",
  });
}

const progressPercentage =
  (loanInfo.paymentsMade /
    (loanInfo.paymentsMade + loanInfo.paymentsRemaining)) *
  100;

function LoanDetailsLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/10">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Loan Details</h1>
              <p className="text-xs text-slate-500">{loanInfo.accountNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Overview */}
            <Card className="border-2 border-blue-100 bg-gradient-to-br from-white to-blue-50/30">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                    Loan Overview
                  </span>
                  <span className="rounded-full border border-green-200 bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    Active
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                  <OverviewTile
                    label="Original Amount"
                    value={formatCurrency(loanInfo.loanAmount)}
                  />
                  <OverviewTile
                    label="Remaining Balance"
                    value={formatCurrency(loanInfo.remainingBalance)}
                    highlight
                  />
                  <OverviewTile
                    label="Monthly Payment"
                    value={formatCurrency(loanInfo.monthlyPayment)}
                  />
                  <OverviewTile
                    label="Interest Rate"
                    value={`${loanInfo.interestRate}%`}
                  />
                </div>

                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                      Loan Progress
                    </span>
                    <span className="text-sm font-bold text-blue-600">
                      {progressPercentage.toFixed(1)}% paid
                    </span>
                  </div>
                  <Progress
                    value={progressPercentage}
                    className="h-3 rounded-full bg-slate-200"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                    <span>{loanInfo.paymentsMade} payments made</span>
                    <span>{loanInfo.paymentsRemaining} remaining</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Make Payment
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Statements
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-green-300 text-green-600 hover:bg-green-50"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refinance
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Payment details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-purple-600" />
                  Payment Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <PaymentTile
                    icon={Calendar}
                    iconColor="text-purple-600"
                    gradient="from-purple-50 to-blue-50"
                    label="Next Payment"
                    amount={loanInfo.monthlyPayment}
                    helper={`Due: ${formatDate(loanInfo.nextPaymentDate)}`}
                  />
                  <PaymentTile
                    icon={CheckCircle}
                    iconColor="text-green-600"
                    gradient="from-green-50 to-emerald-50"
                    label="Last Payment"
                    amount={loanInfo.lastPaymentAmount}
                    helper={`Paid: ${formatDate(loanInfo.lastPaymentDate)}`}
                  />
                  <PaymentTile
                    icon={TrendingUp}
                    iconColor="text-amber-600"
                    gradient="from-amber-50 to-orange-50"
                    label="Interest Paid"
                    amount={loanInfo.interestPaidToDate}
                    helper="Total to date"
                  />
                  <PaymentTile
                    icon={DollarSign}
                    iconColor="text-blue-600"
                    gradient="from-blue-50 to-indigo-50"
                    label="Payoff Amount"
                    amount={loanInfo.payoffAmount}
                    helper="As of today"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Recent payments table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-slate-600" />
                  Recent Payments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="px-2 py-3 text-left text-xs font-semibold text-slate-600">
                          Date
                        </th>
                        <th className="px-2 py-3 text-right text-xs font-semibold text-slate-600">
                          Amount
                        </th>
                        <th className="px-2 py-3 text-right text-xs font-semibold text-slate-600">
                          Principal
                        </th>
                        <th className="px-2 py-3 text-right text-xs font-semibold text-slate-600">
                          Interest
                        </th>
                        <th className="px-2 py-3 text-right text-xs font-semibold text-slate-600">
                          Balance
                        </th>
                        <th className="px-2 py-3 text-center text-xs font-semibold text-slate-600">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentPayments.map((payment) => (
                        <tr
                          key={payment.date}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-2 py-3 text-sm text-slate-700">
                            {formatDate(payment.date)}
                          </td>
                          <td className="px-2 py-3 text-right text-sm font-semibold text-slate-900">
                            {formatCurrency(payment.amount)}
                          </td>
                          <td className="px-2 py-3 text-right text-sm text-slate-600">
                            {formatCurrency(payment.principal)}
                          </td>
                          <td className="px-2 py-3 text-right text-sm text-slate-600">
                            {formatCurrency(payment.interest)}
                          </td>
                          <td className="px-2 py-3 text-right text-sm text-slate-700">
                            {formatCurrency(payment.balance)}
                          </td>
                          <td className="px-2 py-3 text-center">
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                              <CheckCircle className="h-3 w-3" />
                              Paid
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Loan information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5 text-slate-600" />
                  Loan Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <SidebarField label="Loan Type" value={loanInfo.loanType} />
                <SidebarField
                  label="Account Number"
                  value={loanInfo.accountNumber}
                />
                <SidebarField label="Loan Term" value={loanInfo.loanTerm} />
                <SidebarField
                  label="Application Date"
                  value={formatDate(loanInfo.applicationDate)}
                />
                <SidebarField
                  label="Funded Date"
                  value={formatDate(loanInfo.fundedDate)}
                />
              </CardContent>
            </Card>

            {/* Company information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Building2 className="h-5 w-5 text-slate-600" />
                  Company Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <SidebarField
                  label="Business Name"
                  value={companyInfo.businessName}
                />
                <SidebarField
                  label="Entity Type"
                  value={companyInfo.entityType}
                />
                <SidebarField label="EIN" value={companyInfo.ein} />
                <div className="border-t pt-3">
                  <div className="mb-2 flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 text-slate-500" />
                    <p className="text-slate-700">{companyInfo.address}</p>
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-500" />
                    <p className="text-slate-700">{companyInfo.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-500" />
                    <p className="text-slate-700">{companyInfo.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <QuickActionButton
                  icon={Download}
                  label="Download Payment History"
                />
                <QuickActionButton
                  icon={FileText}
                  label="View Loan Agreement"
                />
                <QuickActionButton icon={Calendar} label="Payment Schedule" />
                <QuickActionButton
                  icon={RefreshCw}
                  label="Request Refinance Quote"
                  accent
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewTile(props: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  const { label, value, highlight } = props;
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight ? "border-blue-200 bg-blue-50" : "border-slate-200 bg-white"
      }`}
    >
      <p className="mb-1 text-xs text-slate-500">{label}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function PaymentTile(props: {
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  gradient: string;
  label: string;
  amount: number;
  helper: string;
}) {
  const { icon: Icon, iconColor, gradient, label, amount, helper } = props;
  return (
    <div
      className={`rounded-xl border p-4 ${`bg-gradient-to-br ${gradient} border-slate-200`}`}
    >
      <div className="mb-2 flex items-center gap-3">
        <Icon className={`h-5 w-5 ${iconColor}`} />
        <p className="text-sm font-semibold text-slate-700">{label}</p>
      </div>
      <p className="mb-1 text-2xl font-bold text-slate-900">
        {formatCurrency(amount)}
      </p>
      <p className="text-xs text-slate-600">{helper}</p>
    </div>
  );
}

function SidebarField(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function QuickActionButton(props: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  accent?: boolean;
}) {
  const { icon: Icon, label, accent } = props;
  return (
    <Button
      variant="outline"
      className={`w-full justify-start ${
        accent ? "border-green-300 text-green-600 hover:bg-green-50" : ""
      }`}
    >
      <Icon className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );
}

export const Default: Story = {
  render: () => <LoanDetailsLayout />,
};
