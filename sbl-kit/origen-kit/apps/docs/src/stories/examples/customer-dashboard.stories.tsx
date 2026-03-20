import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bell,
  Building2,
  Calendar,
  Clock,
  DollarSign,
  FileText,
  Layers,
  Megaphone,
  MessageSquare,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, Button, Progress } from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Customer Dashboard",
  parameters: {
    docs: {
      description: {
        component:
          "A customer hub dashboard rebuilt with Origen Kit components – hero, active application alert, quick actions, product tiles, and news cards.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

const userProfile = {
  name: "Robert Green",
  activeLoans: 2,
  lbsScore: 85,
  totalFunded: 400_000,
  hasActiveApplication: true,
  applicationStage: "Underwriting",
  applicationProgress: 65,
};

type Product = {
  id: string;
  name: string;
  description: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | null;
  stats?: Record<string, string | number>;
  hasActiveApplication?: boolean;
  applicationProgress?: number;
};

const products: Product[] = [
  {
    id: "venture-space",
    name: "Venture Space",
    description: "Explore capital raise opportunities.",
    icon: Sparkles,
    gradient: "from-purple-600 via-indigo-600 to-purple-700",
    badge: "New",
  },
  {
    id: "my-products",
    name: "My Products",
    description: "Active loans & applications.",
    icon: Layers,
    gradient: "from-indigo-600 to-purple-700",
    stats: { active: userProfile.activeLoans, pending: 1 },
  },
  {
    id: "small-business",
    name: "Small Business Lending",
    description: "SBA & conventional loans.",
    icon: Building2,
    gradient: "from-blue-600 to-indigo-700",
    stats: { stage: userProfile.applicationStage },
    hasActiveApplication: true,
    applicationProgress: userProfile.applicationProgress,
    badge: "In Progress",
  },
  {
    id: "funding-tracker",
    name: "Funding Tracker",
    description: "Track application progress.",
    icon: TrendingUp,
    gradient: "from-indigo-600 to-blue-700",
  },
  {
    id: "insurance",
    name: "Commercial Insurance",
    description: "Protect your business.",
    icon: Shield,
    gradient: "from-emerald-600 to-teal-700",
    badge: "Recommended",
  },
  {
    id: "community",
    name: "Community Hub",
    description: "Connect & network with peers.",
    icon: Users,
    gradient: "from-blue-600 to-purple-700",
    stats: { members: "2.4K" },
  },
];

type QuickAction = {
  label: string;
  description: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | null;
};

const quickActions: QuickAction[] = [
  {
    label: "Make Payment",
    description: "Pay your loan.",
    icon: DollarSign,
    gradient: "from-emerald-600 to-green-700",
    badge: "Due Soon",
  },
  {
    label: "View Statements",
    description: "Download loan documents.",
    icon: FileText,
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    label: "My Offers",
    description: "View personalized offers.",
    icon: Sparkles,
    gradient: "from-purple-600 to-indigo-700",
    badge: "New",
  },
  {
    label: "Get Support",
    description: "Message your advisor.",
    icon: MessageSquare,
    gradient: "from-slate-600 to-slate-700",
  },
];

type NewsItem = {
  title: string;
  description: string;
  date: string;
  category: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
};

const newsItems: NewsItem[] = [
  {
    title: "SBA Loan Limits Increased",
    description: "New SBA 7(a) limits up to $5.5M announced.",
    date: "Jan 10",
    category: "Update",
    gradient: "from-blue-600 to-indigo-700",
    icon: Megaphone,
  },
  {
    title: "Tax Planning Webinar",
    description: "Join our experts for Q1 tax strategies.",
    date: "Jan 25",
    category: "Event",
    gradient: "from-purple-600 to-indigo-700",
    icon: Calendar,
  },
  {
    title: "Application Tracker Launched",
    description: "Track your loan in real-time with Funding Tracker.",
    date: "Jan 5",
    category: "Feature",
    gradient: "from-emerald-600 to-teal-700",
    icon: Sparkles,
  },
];

function CustomerDashboardLayout() {
  const [showLbsBreakdown, setShowLbsBreakdown] = useState(false);

  const lbsComponents = [
    { name: "Cash Flow", score: 87 },
    { name: "Revenue", score: 82 },
    { name: "Credit", score: 86 },
    { name: "Business Age", score: 90 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 shadow-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-2xl font-bold text-transparent">
                  Customer Dashboard
                </h1>
                <p className="text-xs font-medium text-slate-600">
                  Financial Hub
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-xl hover:bg-slate-100"
              >
                <Bell className="h-5 w-5 text-slate-700" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 text-xs font-bold text-white shadow-lg">
                  3
                </span>
              </Button>
              <Button
                variant="ghost"
                className="flex items-center gap-3 rounded-xl px-4 py-2 hover:bg-slate-100"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold text-slate-900">
                    {userProfile.name}
                  </p>
                  <p className="text-xs text-slate-600">Premium</p>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        {/* Active Application Alert */}
        {userProfile.hasActiveApplication && (
          <Card className="border-2 border-indigo-300 bg-gradient-to-r from-indigo-50 to-purple-50 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 shadow-md">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Application in Progress
                      </h3>
                      <p className="text-sm text-slate-600">
                        Your SBA 7(a) loan is currently in{" "}
                        {userProfile.applicationStage}.
                      </p>
                    </div>
                    <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                      {userProfile.applicationProgress}%
                    </span>
                  </div>
                  <Progress
                    value={userProfile.applicationProgress}
                    className="h-2 bg-slate-200"
                  />
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-sm hover:from-indigo-700 hover:to-purple-800"
                  >
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Funding Tracker
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Hero + LBS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Card className="overflow-hidden rounded-3xl border-none bg-gradient-to-br from-indigo-700 via-purple-700 to-indigo-800 text-white shadow-xl">
            <CardContent className="space-y-6 p-8">
              <div className="space-y-3">
                <h2 className="text-3xl font-bold md:text-4xl">
                  Welcome back, {userProfile.name.split(" ")[0]}
                </h2>
                <p className="text-lg text-white/90">
                  Your financial journey, simplified.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-xl">
                  {userProfile.activeLoans} Active Loans
                </span>
                <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-xl">
                  LBS Score: {userProfile.lbsScore}
                </span>
                <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-xl">
                  ${userProfile.totalFunded.toLocaleString()} Funded
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-slate-200 bg-white/90 shadow-md backdrop-blur-xl">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <Award className="h-5 w-5 text-indigo-600" />
                  <span className="text-sm font-semibold text-slate-900">
                    LBS Score
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setShowLbsBreakdown((v) => !v)}
                >
                  <ChevronRight
                    className={`h-4 w-4 text-slate-500 transition-transform ${
                      showLbsBreakdown ? "rotate-90" : ""
                    }`}
                  />
                </Button>
              </div>
              <div className="text-4xl font-bold text-slate-900">
                {userProfile.lbsScore}
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                <span className="text-sm text-slate-700">
                  +13 points this month
                </span>
              </div>

              {showLbsBreakdown && (
                <div className="mt-2 space-y-2 border-t border-slate-200 pt-3">
                  {lbsComponents.map((component) => (
                    <div
                      key={component.name}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-sm text-slate-700">
                        {component.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
                            style={{ width: `${component.score}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-sm font-semibold text-slate-900">
                          {component.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Quick Actions
              </h3>
              <p className="text-sm text-slate-600">
                Handle the most common tasks in a few clicks.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Card
                key={action.label}
                className="group relative cursor-pointer overflow-hidden border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
              >
                {action.badge && (
                  <span className="absolute right-2 top-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-700 px-2 py-1 text-xs font-bold text-white shadow-sm">
                    {action.badge}
                  </span>
                )}
                <CardContent className="p-6">
                  <div
                    className={`h-12 w-12 bg-gradient-to-br ${action.gradient} mb-4 flex items-center justify-center rounded-2xl`}
                  >
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="mb-1 font-bold text-slate-900">
                    {action.label}
                  </h4>
                  <p className="text-xs text-slate-600">{action.description}</p>
                  <ArrowUpRight className="mt-3 h-4 w-4 text-slate-400 transition-colors group-hover:text-indigo-700" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Your Products & Services
              </h3>
              <p className="text-sm text-slate-600">
                Personalized based on your activity.
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800"
            >
              View All
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Card
                key={product.id}
                className={`group cursor-pointer overflow-hidden border bg-white transition-all hover:-translate-y-2 hover:shadow-xl ${
                  product.hasActiveApplication
                    ? "border-indigo-300 ring-2 ring-indigo-200"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <CardContent className="flex h-full flex-col gap-4 space-y-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`h-14 w-14 bg-gradient-to-br ${product.gradient} flex items-center justify-center rounded-2xl shadow-md`}
                    >
                      <product.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {product.badge && (
                        <span className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-700 px-2 py-1 text-xs font-bold text-white">
                          {product.badge}
                        </span>
                      )}
                      {!product.badge && product.stats && (
                        <Zap className="h-4 w-4 text-indigo-600" />
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-1 text-base font-bold text-slate-900">
                      {product.name}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {product.description}
                    </p>
                  </div>

                  {product.stats && (
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(product.stats).map(([key, value]) => (
                        <span
                          key={key}
                          className="rounded-lg bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700"
                        >
                          {String(value)} {key}
                        </span>
                      ))}
                    </div>
                  )}

                  {product.hasActiveApplication &&
                    product.applicationProgress && (
                      <>
                        <div className="flex items-center justify-between text-xs text-slate-600">
                          <span>Application Progress</span>
                          <span className="font-semibold">
                            {product.applicationProgress}%
                          </span>
                        </div>
                        <Progress
                          value={product.applicationProgress}
                          className="h-2 bg-slate-200"
                        />
                      </>
                    )}

                  <Button className="!mt-auto w-full bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-sm hover:from-indigo-700 hover:to-purple-800">
                    Open
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* News */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Latest Updates
              </h3>
              <p className="text-sm text-slate-600">
                Curated for you based on your interests.
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800"
            >
              View All
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {newsItems.map((item) => (
              <Card
                key={item.title}
                className="group h-full cursor-pointer overflow-hidden border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
              >
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-12 w-12 bg-gradient-to-br ${item.gradient} flex flex-shrink-0 items-center justify-center rounded-xl shadow-md`}
                    >
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700">
                      {item.category}
                    </span>
                  </div>
                  <div>
                    <h4 className="mb-2 text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-700">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{item.date}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-indigo-700" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => <CustomerDashboardLayout />,
};
