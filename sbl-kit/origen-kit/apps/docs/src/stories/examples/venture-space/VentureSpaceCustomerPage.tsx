import { useState } from "react";
import {
  ArrowLeft,
  DollarSign,
  PieChart,
  Sparkles,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Rocket,
  Trophy,
  Users,
  Building2,
  LineChart,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Slider,
} from "@origen-kit/ui";
import { OnboardingWorkflow } from "./OnboardingWorkflow";

type Ownership = {
  owner: string;
  percentage: number;
  shares: number;
};

type DealTerms = {
  postMoneyValuation: number;
  lendistryPercentage: number;
  dilutedOwnership: Array<Ownership & { newPercentage: number }>;
};

type CapitalOption = {
  type: string;
  range: [number, number];
  interestRate: string;
  term: string;
  valuation: string;
  description: string;
  recommended: boolean;
};

type ImprovementSuggestion = {
  metric: string;
  current: string;
  target: string;
  impact: string;
  priority: "high" | "medium";
  actions: string[];
};

const businessData = {
  name: "Tech Solutions Inc",
  currentValuation: 2730000,
  metrics: {
    roe: 40.0,
    revenue: 1200000,
    ebitda: 210000,
    profitMargin: 15.0,
  },
  currentOwnership: [
    { owner: "You", percentage: 75, shares: 75000 },
    { owner: "Co-founder", percentage: 20, shares: 20000 },
    { owner: "Angel Investors", percentage: 5, shares: 5000 },
  ] as Ownership[],
};

export function VentureSpaceCustomerPage() {
  const [raiseAmount, setRaiseAmount] = useState(500000);
  const [viewingCapTable, setViewingCapTable] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const calculateDilution = (amount: number): DealTerms => {
    const postMoneyValuation = businessData.currentValuation + amount;
    const newSharesPercentage = (amount / postMoneyValuation) * 100;
    const dilutionFactor = 1 - newSharesPercentage / 100;
    return {
      postMoneyValuation,
      lendistryPercentage: newSharesPercentage,
      dilutedOwnership: businessData.currentOwnership.map((owner) => ({
        ...owner,
        newPercentage: owner.percentage * dilutionFactor,
      })),
    };
  };

  const dealTerms = calculateDilution(raiseAmount);

  const capitalOptions: CapitalOption[] = [
    {
      type: "Convertible Note",
      range: [100000, 500000],
      interestRate: "5-7%",
      term: "3 years",
      valuation: "Discount at next round",
      description: "Flexible debt instrument that converts to equity",
      recommended: raiseAmount <= 500000,
    },
    {
      type: "SAFE Agreement",
      range: [250000, 750000],
      interestRate: "N/A",
      term: "Until next round",
      valuation: "Valuation cap",
      description: "Simple agreement for future equity",
      recommended: raiseAmount > 300000 && raiseAmount <= 750000,
    },
    {
      type: "Series Seed",
      range: [500000, 2000000],
      interestRate: "N/A",
      term: "Equity",
      valuation: "Pre-money negotiated",
      description: "Direct equity investment with board rights",
      recommended: raiseAmount > 750000,
    },
  ];

  const improvementSuggestions: ImprovementSuggestion[] = [
    {
      metric: "Revenue Growth",
      current: "35% YoY",
      target: "50% YoY",
      impact: "Better valuation multiple",
      priority: "high",
      actions: ["Expand to 2 new markets", "Launch premium product tier", "Build strategic partnerships"],
    },
    {
      metric: "Profit Margin",
      current: "15%",
      target: "20%",
      impact: "Lower cost of capital",
      priority: "medium",
      actions: ["Optimize operational costs", "Renegotiate vendor contracts", "Implement automation"],
    },
    {
      metric: "Debt-to-Equity",
      current: "0.89",
      target: "< 0.60",
      impact: "Improved deal terms",
      priority: "high",
      actions: ["Pay down existing debt", "Increase retained earnings", "Consider equity vs debt"],
    },
    {
      metric: "Customer Acquisition Cost",
      current: "Not tracked",
      target: "< $500",
      impact: "Higher investor confidence",
      priority: "medium",
      actions: ["Implement analytics tracking", "Optimize marketing spend", "Improve conversion rates"],
    },
  ];

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  const formatPercent = (value: number) => `${value.toFixed(1)}%`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30">
      <OnboardingWorkflow
        isOpen={showOnboarding && !hasCompletedOnboarding}
        onClose={() => setShowOnboarding(false)}
        onComplete={() => setHasCompletedOnboarding(true)}
      />

      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Hub
            </Button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600">
                <Rocket className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Venture Space</h1>
                <p className="text-sm text-slate-600">Explore Capital Raise Opportunities</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hasCompletedOnboarding && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowOnboarding(true)}
                className="gap-2 border-indigo-300 text-indigo-700 hover:bg-indigo-50"
              >
                <Sparkles className="h-4 w-4" />
                Restart Tour
              </Button>
            )}
            <Button size="sm" variant="outline" className="gap-2 border-purple-300 text-purple-700 hover:bg-purple-50">
              <Building2 className="h-4 w-4" />
              Advisor View
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <Card className="border-2 border-indigo-200 bg-gradient-to-br from-white to-indigo-50/30">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{businessData.name}</CardTitle>
                  <p className="mt-1 text-slate-600">Current Enterprise Valuation</p>
                  <p className="mt-2 text-3xl font-bold text-indigo-900">
                    {formatCurrency(businessData.currentValuation)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600">Your Ownership</p>
                  <p className="text-2xl font-bold text-slate-900">{businessData.currentOwnership[0].percentage}%</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <MetricCard label="ROE" value={formatPercent(businessData.metrics.roe)} />
                <MetricCard label="Revenue" value={formatCurrency(businessData.metrics.revenue)} />
                <MetricCard label="EBITDA" value={formatCurrency(businessData.metrics.ebitda)} />
                <MetricCard label="Profit Margin" value={formatPercent(businessData.metrics.profitMargin)} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="h-full border-2 border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-indigo-600" />
                  Structure Your Capital Raise
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold text-slate-900">Raise Amount</Label>
                    <Input
                      type="number"
                      value={raiseAmount}
                      onChange={(e) => setRaiseAmount(Number(e.target.value))}
                      className="mt-3 h-14 text-2xl font-bold"
                      min={100000}
                      max={2000000}
                      step={50000}
                    />
                    <Slider
                      value={[raiseAmount]}
                      onValueChange={([value]) => setRaiseAmount(value)}
                      min={100000}
                      max={2000000}
                      step={50000}
                      className="mt-4"
                    />
                    <div className="mt-2 flex justify-between text-xs text-slate-600">
                      <span>$100K</span>
                      <span>$2M</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-semibold text-slate-900">Available Capital Options</Label>
                    {capitalOptions.map((option) => {
                      return <CapitalOptionCard key={option.type} option={option} formatCurrency={formatCurrency} />;
                    })}
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  >
                    <Rocket className="mr-2 h-5 w-5" />
                    Request {formatCurrency(raiseAmount)} from Lendistry
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="mb-4 border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <PieChart className="h-5 w-5 text-purple-600" />
                  Deal Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="mb-1 text-sm text-slate-600">Post-Money Valuation</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {formatCurrency(dealTerms.postMoneyValuation)}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-600">
                    +{formatCurrency(raiseAmount)} raised
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-600">Lendistry Ownership</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {formatPercent(dealTerms.lendistryPercentage)}
                  </p>
                </div>
                <div className="rounded-lg border-2 border-purple-200 bg-white p-3">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">Before</span>
                    <span className="text-lg font-bold text-slate-900">
                      {formatPercent(businessData.currentOwnership[0].percentage)}
                    </span>
                  </div>
                  <ArrowRight className="mx-auto my-1 h-4 w-4 text-slate-400" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">After</span>
                    <span className="text-lg font-bold text-purple-900">
                      {formatPercent(dealTerms.dilutedOwnership[0].newPercentage)}
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                  onClick={() => setViewingCapTable((prev) => !prev)}
                >
                  <Users className="mr-2 h-4 w-4" />
                  {viewingCapTable ? "Hide" : "View"} Full Cap Table
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-emerald-200 bg-gradient-to-br from-white to-emerald-50/30">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Trophy className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <div>
                    <p className="mb-1 text-sm font-semibold text-slate-900">Why Lendistry?</p>
                    <ul className="space-y-1 text-xs text-slate-700">
                      <li>• Founder-friendly terms</li>
                      <li>• Expert growth guidance</li>
                      <li>• Fast decision process</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {viewingCapTable && (
          <div className="mb-8">
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <CardTitle>Capitalization Table</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="mb-3 font-semibold text-slate-900">Current Cap Table</h4>
                    <div className="space-y-2">
                      {businessData.currentOwnership.map((owner) => (
                        <OwnershipRow
                          key={owner.owner}
                          owner={owner.owner}
                          value={formatPercent(owner.percentage)}
                          subtitle={`${owner.shares.toLocaleString()} shares`}
                          tone="current"
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-3 font-semibold text-slate-900">Post-Deal Cap Table</h4>
                    <div className="space-y-2">
                      {dealTerms.dilutedOwnership.map((owner) => (
                        <OwnershipRow
                          key={owner.owner}
                          owner={owner.owner}
                          value={formatPercent(owner.newPercentage)}
                          subtitle={`-${formatPercent(owner.percentage - owner.newPercentage)} dilution`}
                          tone="post"
                        />
                      ))}
                      <div className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 p-3 text-white">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="font-medium">Lendistry</span>
                          <span className="font-bold">{formatPercent(dealTerms.lendistryPercentage)}</span>
                        </div>
                        <div className="text-xs text-white/80">New investor</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Card className="border-2 border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-indigo-600" />
              Improve Your Deal Terms
            </CardTitle>
            <p className="text-sm text-slate-600">
              Focus on these metrics to secure better valuation and terms
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {improvementSuggestions.map((suggestion) => (
                <ImprovementSuggestionCard
                  key={suggestion.metric}
                  suggestion={suggestion}
                />
              ))}
            </div>

            <div className="rounded-xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 text-indigo-600" />
                <div>
                  <p className="mb-2 font-semibold text-slate-900">Want personalized guidance?</p>
                  <p className="mb-3 text-sm text-slate-700">
                    Schedule a call with our investment team to review your metrics and build a customized growth plan.
                  </p>
                  <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                    Schedule Strategy Session
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
                <div>
                  <p className="mb-1 font-semibold text-amber-900">Heads up</p>
                  <p className="text-sm text-amber-800">
                    Improving these metrics can increase investor confidence and strengthen terms.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-indigo-200 bg-white p-3">
      <p className="mb-1 text-xs text-slate-600">{label}</p>
      <p className="text-xl font-bold text-indigo-900">{value}</p>
    </div>
  );
}

function CapitalOptionCard({
  option,
  formatCurrency,
}: {
  option: CapitalOption;
  formatCurrency: (amount: number) => string;
}) {
  const isRecommended = option.recommended;
  return (
    <div
      className={`rounded-xl border-2 p-4 transition-all ${
        isRecommended ? "border-indigo-300 bg-gradient-to-r from-indigo-50 to-purple-50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-2 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-slate-900">{option.type}</h4>
          {isRecommended && (
            <span className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-2 py-1 text-xs font-bold text-white">
              Recommended
            </span>
          )}
        </div>
        <span className="text-sm text-slate-600">
          {formatCurrency(option.range[0])} - {formatCurrency(option.range[1])}
        </span>
      </div>
      <p className="mb-3 text-sm text-slate-700">{option.description}</p>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div>
          <span className="text-slate-600">Interest:</span>
          <span className="ml-1 font-semibold text-slate-900">{option.interestRate}</span>
        </div>
        <div>
          <span className="text-slate-600">Term:</span>
          <span className="ml-1 font-semibold text-slate-900">{option.term}</span>
        </div>
        <div>
          <span className="text-slate-600">Type:</span>
          <span className="ml-1 font-semibold text-slate-900">{option.valuation}</span>
        </div>
      </div>
    </div>
  );
}

function OwnershipRow({
  owner,
  value,
  subtitle,
  tone,
}: {
  owner: string;
  value: string;
  subtitle: string;
  tone: "current" | "post";
}) {
  return (
    <div
      className={`rounded-lg border p-3 ${
        tone === "current" ? "border-slate-200 bg-slate-50" : "border-purple-200 bg-purple-50"
      }`}
    >
      <div className="mb-1 flex items-center justify-between">
        <span className="font-medium text-slate-900">{owner}</span>
        <span className={`font-bold ${tone === "current" ? "text-slate-900" : "text-purple-900"}`}>{value}</span>
      </div>
      <div className="text-xs text-slate-600">
        <span className={tone === "post" ? "text-red-600" : ""}>{subtitle}</span>
      </div>
    </div>
  );
}

function ImprovementSuggestionCard({ suggestion }: { suggestion: ImprovementSuggestion }) {
  return (
    <div className="rounded-xl border-2 border-slate-200 p-4 transition-all hover:border-indigo-300">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h4 className="font-bold text-slate-900">{suggestion.metric}</h4>
          <p className="mt-1 text-xs text-slate-600">{suggestion.impact}</p>
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            suggestion.priority === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
          }`}
        >
          {suggestion.priority === "high" ? "High Priority" : "Medium Priority"}
        </span>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-slate-50 p-2">
          <p className="mb-1 text-xs text-slate-600">Current</p>
          <p className="text-sm font-bold text-slate-900">{suggestion.current}</p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2">
          <p className="mb-1 text-xs text-slate-600">Target</p>
          <p className="text-sm font-bold text-emerald-900">{suggestion.target}</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-slate-700">Action Steps:</p>
        <ul className="space-y-1">
          {suggestion.actions.map((action) => (
            <li key={action} className="flex items-start gap-2 text-xs text-slate-700">
              <CheckCircle className="mt-0.5 h-3 w-3 flex-shrink-0 text-indigo-600" />
              {action}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
