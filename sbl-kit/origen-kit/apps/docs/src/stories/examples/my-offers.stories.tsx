import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardContent, Button, Label, Slider } from "@origen-kit/ui";
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCheck,
  CheckCircle,
  DollarSign,
  Settings,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const proactiveOffers = [
  {
    id: "offer-1",
    type: "SBA 7(a) Loan",
    amountLabel: "$250K",
    termLabel: "60 months",
    rateLabel: "6.5%",
    monthlyPaymentLabel: "$4,877",
    benefits: [
      "Low fixed rate",
      "No prepayment penalty",
      "Flexible use of funds",
      "Build business credit",
    ],
    recommended: true,
    preApproved: true,
    gradient: "from-indigo-600 to-purple-600",
    icon: Award,
  },
  {
    id: "offer-2",
    type: "Business Line of Credit",
    amountLabel: "$100K",
    termLabel: "12 months",
    rateLabel: "8.5%",
    monthlyPaymentLabel: "$8,698",
    benefits: [
      "Draw as needed",
      "Pay interest only on what you use",
      "Revolving credit",
      "Quick access to funds",
    ],
    recommended: false,
    preApproved: true,
    gradient: "from-blue-600 to-cyan-600",
    icon: Zap,
  },
  {
    id: "offer-3",
    type: "Equipment Financing",
    amountLabel: "$150K",
    termLabel: "48 months",
    rateLabel: "7.2%",
    monthlyPaymentLabel: "$3,598",
    benefits: [
      "100% financing available",
      "Equipment as collateral",
      "Tax advantages",
      "Preserve working capital",
    ],
    recommended: false,
    preApproved: false,
    gradient: "from-emerald-600 to-green-600",
    icon: DollarSign,
  },
] as const;

const meta: Meta = {
  title: "Examples/My Offers",
  parameters: {
    docs: {
      description: {
        component:
          "A My Offers page rebuilt to match the prototype layout, using Origen Kit components and static data only (no app logic).",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function MyOffersLayout() {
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
                  My Loan Offers
                </h1>
                <p className="text-sm text-slate-500">
                  Personalized offers based on your profile
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 px-4 py-2">
              <Award className="h-5 w-5 text-emerald-600" />
              <div>
                <div className="text-xs text-slate-600">LBS Score</div>
                <div className="text-lg font-bold text-emerald-700">85</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 shadow-2xl md:p-12">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTJjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
            <div className="relative z-10">
              <div className="mb-4 flex items-center gap-3">
                <Sparkles className="h-8 w-8 text-white" />
                <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur-xl">
                  3 Pre-Qualified Offers Available
                </span>
              </div>
              <h2 className="mb-3 text-4xl font-bold text-white md:text-5xl">
                You&apos;re Pre-Qualified! 🎉
              </h2>
              <p className="mb-6 text-xl text-white/90">
                Based on your LBS score of 85, we&apos;ve prepared exclusive
                loan offers tailored for your business.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-full border border-white/30 bg-white/20 px-4 py-2 backdrop-blur-xl">
                  <span className="text-sm font-semibold text-white">
                    Up to $250K Available
                  </span>
                </div>
                <div className="rounded-full border border-white/30 bg-white/20 px-4 py-2 backdrop-blur-xl">
                  <span className="text-sm font-semibold text-white">
                    Rates from 6.5%
                  </span>
                </div>
                <div className="rounded-full border border-white/30 bg-white/20 px-4 py-2 backdrop-blur-xl">
                  <span className="text-sm font-semibold text-white">
                    Fast Approval
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Offers Grid */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          {proactiveOffers.map((offer) => {
            const IconComponent = offer.icon;
            return (
              <Card
                key={offer.id}
                className={`group h-full cursor-pointer border-2 transition-all hover:-translate-y-2 hover:shadow-2xl ${
                  offer.recommended
                    ? "border-indigo-300 ring-2 ring-indigo-200"
                    : "border-slate-200 hover:border-indigo-200"
                } overflow-hidden bg-white`}
              >
                <CardContent className="p-6">
                  {offer.recommended && (
                    <div className="-mx-6 -mt-6 mb-4 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-white">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-sm font-bold">
                        Recommended for You
                      </span>
                    </div>
                  )}

                  <div
                    className={`h-14 w-14 bg-gradient-to-br ${offer.gradient} mb-4 flex items-center justify-center rounded-2xl shadow-lg`}
                  >
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>

                  <div className="mb-4">
                    <h3 className="mb-2 text-xl font-bold text-slate-900">
                      {offer.type}
                    </h3>
                    {offer.preApproved && (
                      <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle className="h-3 w-3" />
                        Pre-Approved
                      </div>
                    )}
                  </div>

                  <div className="mb-6 space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                      <span className="text-sm text-slate-600">
                        Loan Amount
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        {offer.amountLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                      <span className="text-sm text-slate-600">
                        Interest Rate
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        {offer.rateLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                      <span className="text-sm text-slate-600">
                        Monthly Payment
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        {offer.monthlyPaymentLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                      <span className="text-sm text-slate-600">Term</span>
                      <span className="text-lg font-bold text-slate-900">
                        {offer.termLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="mb-2 text-xs font-semibold text-slate-700">
                      Key Benefits:
                    </p>
                    <ul className="space-y-1">
                      {offer.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle className="h-3 w-3 flex-shrink-0 text-emerald-600" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <Button
                      className={`w-full bg-gradient-to-r ${offer.gradient} text-white hover:opacity-90`}
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      Customize Offer
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-slate-300 hover:bg-slate-50"
                    >
                      <CheckCheck className="mr-2 h-4 w-4" />
                      Accept Offer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Static Customize Section (no interactive logic) */}
        <div className="mb-8">
          <Card className="border-2 border-indigo-300 bg-white shadow-xl">
            <CardContent className="p-8">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      Customize Your Offer
                    </h3>
                    <p className="text-sm text-slate-600">SBA 7(a) Loan</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <div className="mb-8">
                    <div className="mb-3 flex items-center justify-between">
                      <Label className="text-sm font-semibold text-slate-900">
                        Loan Amount
                      </Label>
                      <span className="text-2xl font-bold text-indigo-700">
                        $250K
                      </span>
                    </div>
                    <Slider
                      value={[250000]}
                      min={50000}
                      max={500000}
                      disabled
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>$50K</span>
                      <span>$500K</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="mb-3 flex items-center justify-between">
                      <Label className="text-sm font-semibold text-slate-900">
                        Loan Term
                      </Label>
                      <span className="text-2xl font-bold text-indigo-700">
                        60 months
                      </span>
                    </div>
                    <Slider
                      value={[60]}
                      min={12}
                      max={120}
                      disabled
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>1 year</span>
                      <span>10 years</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
                  <h4 className="mb-4 text-lg font-bold text-slate-900">
                    Your Custom Offer
                  </h4>

                  <div className="mb-6 space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-white p-3">
                      <span className="text-sm text-slate-600">
                        Monthly Payment
                      </span>
                      <span className="text-xl font-bold text-indigo-700">
                        $4,877
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-white p-3">
                      <span className="text-sm text-slate-600">
                        Total Interest
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        $42,620
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-white p-3">
                      <span className="text-sm text-slate-600">
                        Total Repayment
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        $292,620
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-white p-3">
                      <span className="text-sm text-slate-600">
                        Interest Rate
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        6.5% APR
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-6 text-white hover:from-indigo-700 hover:to-purple-700">
                      <CheckCheck className="mr-2 h-5 w-5" />
                      Accept This Offer
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-indigo-300 text-indigo-700 hover:bg-indigo-50"
                    >
                      Save &amp; Compare
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Why Pre-Qualified */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50/30">
            <CardContent className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                Strong LBS Score
              </h3>
              <p className="text-sm text-slate-600">
                Your score of 85 qualifies you for our best rates and terms.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 bg-gradient-to-br from-white to-green-50/30">
            <CardContent className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-emerald-600">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                Proven Cash Flow
              </h3>
              <p className="text-sm text-slate-600">
                Your financial documents show strong, consistent revenue.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50/30">
            <CardContent className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-600">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                Business Maturity
              </h3>
              <p className="text-sm text-slate-600">
                Your business history and track record inspire confidence.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => <MyOffersLayout />,
};
