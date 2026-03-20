import { useState, type Dispatch, type SetStateAction } from "react";
import {
  X,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Link as LinkIcon,
  Database,
  Building2,
  PieChart,
  TrendingUp,
  FileText,
  Upload,
  HelpCircle,
  Sparkles,
  DollarSign,
  Users,
  BarChart3,
  AlertCircle,
} from "lucide-react";
import { Button, Card, CardContent } from "@origen-kit/ui";

type IntegrationsConnected = { erp: boolean; bank: boolean };
type OnboardingWorkflowProps = { isOpen: boolean; onClose: () => void; onComplete?: () => void };

export function OnboardingWorkflow({ isOpen, onClose, onComplete }: OnboardingWorkflowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [integrationsConnected, setIntegrationsConnected] = useState<IntegrationsConnected>({ erp: false, bank: false });
  const [documentsUploaded, setDocumentsUploaded] = useState<string[]>([]);

  const steps = [
    { id: "welcome", title: "Welcome to Venture Space", icon: Sparkles, component: WelcomeStep },
    { id: "integrations", title: "Connect Your Financial Data", icon: Database, component: IntegrationsStep },
    { id: "cap-table", title: "Understanding Your Cap Table", icon: PieChart, component: CapTableTutorial },
    { id: "valuation", title: "Business Valuation Explained", icon: TrendingUp, component: ValuationTutorial },
    { id: "capital-raise", title: "Initiating Your Capital Raise", icon: DollarSign, component: CapitalRaiseStep },
    { id: "complete", title: "You're All Set!", icon: CheckCircle, component: CompleteStep },
  ] as const;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps([...completedSteps, steps[currentStep].id]);
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleComplete = () => {
    setCompletedSteps([...completedSteps, steps[currentStep].id]);
    onComplete?.();
    onClose();
  };

  if (!isOpen) return null;

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Venture Space Onboarding</h2>
            <button onClick={onClose} className="text-white/80 transition-colors hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = completedSteps.includes(step.id);
              const isCurrent = index === currentStep;
              return (
                <div key={step.id} className="flex flex-1 items-center">
                  <div className="relative">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                        isCompleted ? "bg-emerald-500" : isCurrent ? "bg-white text-indigo-600" : "bg-white/20"
                      }`}
                    >
                      {isCompleted ? <CheckCircle className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`absolute left-10 top-5 h-0.5 w-full transition-all ${isCompleted ? "bg-emerald-500" : "bg-white/20"}`}
                        style={{ width: "100%" }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4">
            <p className="text-sm text-white/90">
              Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
            </p>
          </div>
        </div>

        <div className="max-h-[calc(90vh-280px)] overflow-y-auto p-6">
          <CurrentStepComponent
            integrationsConnected={integrationsConnected}
            setIntegrationsConnected={setIntegrationsConnected}
            documentsUploaded={documentsUploaded}
            setDocumentsUploaded={setDocumentsUploaded}
          />
        </div>

        <div className="border-t border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            {currentStep === steps.length - 1 ? (
              <Button
                onClick={handleComplete}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              >
                Complete Onboarding
                <CheckCircle className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WelcomeStep() {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600">
        <Sparkles className="h-10 w-10 text-white" />
      </div>
      <h3 className="mb-4 text-2xl font-bold text-slate-900">Welcome to Your Capital Journey</h3>
      <p className="mx-auto mb-6 max-w-2xl text-slate-600">
        We'll guide you through connecting your financial data, understanding your business valuation, and exploring
        capital raise opportunities. This process takes about 10 minutes.
      </p>
      <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-3">
        {[
          {
            icon: Database,
            title: "Connect Data",
            description: "Link your ERP and bank accounts for real-time insights",
          },
          {
            icon: PieChart,
            title: "Learn the Basics",
            description: "Understand cap tables and business valuation",
          },
          {
            icon: DollarSign,
            title: "Raise Capital",
            description: "Explore funding options tailored to your business",
          },
        ].map((item) => (
          <Card key={item.title} className="border-2 border-indigo-200">
            <CardContent className="p-4 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="mb-1 font-semibold text-slate-900">{item.title}</h4>
              <p className="text-xs text-slate-600">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

type IntegrationsStepProps = {
  integrationsConnected: IntegrationsConnected;
  setIntegrationsConnected: Dispatch<SetStateAction<IntegrationsConnected>>;
};

function IntegrationsStep({
  integrationsConnected,
  setIntegrationsConnected,
}: IntegrationsStepProps) {
  const integrations = [
    {
      id: "erp",
      name: "ERP System",
      icon: Building2,
      description: "QuickBooks, Xero, NetSuite, or similar",
      benefits: ["Real-time financial data", "Automated reporting", "Accurate revenue tracking"],
    },
    {
      id: "bank",
      name: "Bank Account",
      icon: Database,
      description: "Via Plaid secure connection",
      benefits: ["Cash flow analysis", "Transaction history", "Working capital insights"],
    },
  ] as const;

  const handleConnect = (id: keyof IntegrationsConnected) => {
    setIntegrationsConnected((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div>
      <h3 className="mb-2 text-2xl font-bold text-slate-900">Connect Your Financial Data</h3>
      <p className="mb-6 text-slate-600">
        Securely connect your financial systems to get real-time insights and accurate valuations.
      </p>
      <div className="space-y-4">
        {integrations.map((integration) => (
          <IntegrationCard
            key={integration.id}
            integration={integration}
            isConnected={integrationsConnected[integration.id]}
            onConnect={() => handleConnect(integration.id)}
          />
        ))}
      </div>
      <div className="mt-6 rounded-xl border-2 border-blue-200 bg-blue-50 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 text-blue-600" />
          <div>
            <p className="mb-1 font-semibold text-blue-900">Your Data is Secure</p>
            <p className="text-sm text-blue-800">
              We use bank-level encryption and never store your login credentials. You can disconnect at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CapTableTutorial() {
  const [activeExample, setActiveExample] = useState(0);
  const examples = [
    {
      title: "Current Ownership",
      description: "Your company ownership before raising capital",
      data: [{ name: "You (Founders)", percentage: 100, color: "from-indigo-600 to-purple-600" }],
    },
    {
      title: "After Raising $250K",
      description: "How ownership changes with a new investment",
      data: [
        { name: "You (Founders)", percentage: 80, color: "from-indigo-600 to-purple-600" },
        { name: "New Investors", percentage: 20, color: "from-emerald-600 to-green-600" },
      ],
    },
  ] as const;

  return (
    <div>
      <h3 className="mb-2 text-2xl font-bold text-slate-900">Understanding Your Cap Table</h3>
      <p className="mb-6 text-slate-600">
        A capitalization table (cap table) shows who owns your company and how much they own.
      </p>
      <div className="mb-6 grid gap-6 md:grid-cols-2">
        {examples.map((example, i) => (
          <Card
            key={i}
            className={`cursor-pointer border-2 transition-all ${
              activeExample === i ? "border-indigo-600 ring-4 ring-indigo-100" : "border-slate-200"
            }`}
            onClick={() => setActiveExample(i)}
          >
            <CardContent className="p-6">
              <h4 className="mb-2 font-bold text-slate-900">{example.title}</h4>
              <p className="mb-4 text-sm text-slate-600">{example.description}</p>
              <div className="space-y-3">
                {example.data.map((item, idx) => (
                  <div key={idx}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                      <span className="text-sm font-bold text-slate-900">{item.percentage}%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                      <div className={`h-full bg-gradient-to-r ${item.color}`} style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <HelpCircle className="mt-0.5 h-5 w-5 text-indigo-600" />
            <div>
              <h4 className="mb-2 font-semibold text-slate-900">Key Concepts</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" />
                  <span><strong>Equity:</strong> Ownership stake in your company</span>
                </li>
                <li className="flex items-start gap-2">
                  <PieChart className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" />
                  <span>
                    <strong>Dilution:</strong> When new shares are issued, existing ownership percentages decrease
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" />
                  <span>
                    <strong>Pre/Post-Money Valuation:</strong> Company value before and after investment
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ValuationTutorial() {
  const metrics = [
    {
      name: "Revenue Multiple",
      icon: BarChart3,
      description: "Your company value based on annual revenue",
      example: "$1M revenue × 3x multiple = $3M valuation",
      color: "from-blue-600 to-indigo-600",
    },
    {
      name: "Market Comparison",
      icon: TrendingUp,
      description: "How similar companies in your industry are valued",
      example: "SaaS companies typically valued at 5-10x revenue",
      color: "from-indigo-600 to-purple-600",
    },
    {
      name: "Growth Trajectory",
      icon: Sparkles,
      description: "Future potential based on your growth rate",
      example: "50% YoY growth = higher valuation multiple",
      color: "from-purple-600 to-pink-600",
    },
  ];

  return (
    <div>
      <h3 className="mb-2 text-2xl font-bold text-slate-900">How We Value Your Business</h3>
      <p className="mb-6 text-slate-600">
        We use multiple methods to provide an accurate and fair valuation of your company.
      </p>
      <div className="mb-6 space-y-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.name} className="border-2 border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${metric.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-bold text-slate-900">{metric.name}</h4>
                    <p className="mb-2 text-sm text-slate-600">{metric.description}</p>
                    <div className="rounded-lg bg-slate-50 p-3">
                      <p className="font-mono text-sm text-slate-700">{metric.example}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <Card className="border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 text-emerald-600" />
            <div>
              <h4 className="mb-2 font-semibold text-emerald-900">Pro Tip</h4>
              <p className="text-sm text-emerald-800">
                Connect your financial integrations to get real-time valuations updated automatically. This helps you
                see the impact of your business growth on potential funding opportunities.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

type CapitalRaiseStepProps = {
  documentsUploaded: string[];
  setDocumentsUploaded: Dispatch<SetStateAction<string[]>>;
};

function CapitalRaiseStep({
  documentsUploaded,
  setDocumentsUploaded,
}: CapitalRaiseStepProps) {
  const requiredDocuments = [
    { id: "financials", name: "Financial Statements", description: "Last 12 months of P&L and balance sheet" },
    { id: "tax", name: "Tax Returns", description: "Most recent business tax return" },
    { id: "pitch", name: "Pitch Deck", description: "Company overview and growth plan (optional)" },
  ];

  const handleUpload = (docId: string) => {
    if (!documentsUploaded.includes(docId)) {
      setDocumentsUploaded((prev) => [...prev, docId]);
    }
  };

  return (
    <div>
      <h3 className="mb-2 text-2xl font-bold text-slate-900">Initiate Your Capital Raise</h3>
      <p className="mb-6 text-slate-600">Follow these steps to start exploring funding opportunities.</p>

      <div className="mb-6 space-y-4">
        <Card className="border-2 border-indigo-200">
          <CardContent className="p-6">
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 font-bold text-white">
                1
              </div>
              <div>
                <h4 className="mb-1 font-bold text-slate-900">Determine Your Funding Need</h4>
                <p className="text-sm text-slate-600">Use the capital slider on the main page to see funding scenarios</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-indigo-200">
          <CardContent className="p-6">
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 font-bold text-white">
                2
              </div>
              <div className="flex-1">
                <h4 className="mb-3 font-bold text-slate-900">Upload Required Documents</h4>
                <div className="space-y-2">
                  {requiredDocuments.map((doc) => (
                    <DocumentUploadRow
                      key={doc.id}
                      name={doc.name}
                      description={doc.description}
                      isUploaded={documentsUploaded.includes(doc.id)}
                      onUpload={() => handleUpload(doc.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-indigo-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 font-bold text-white">
                3
              </div>
              <div>
                <h4 className="mb-1 font-bold text-slate-900">Review AI Recommendations</h4>
                <p className="text-sm text-slate-600">
                  Our AI will analyze your data and suggest optimal funding structures
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
            <p className="text-sm text-amber-900">
              <strong>Next Steps:</strong> After onboarding, you can submit a formal capital raise request. An advisor
              will review your information and reach out within 24-48 hours.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function CompleteStep() {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-green-600">
        <CheckCircle className="h-10 w-10 text-white" />
      </div>
      <h3 className="mb-4 text-2xl font-bold text-slate-900">You're Ready to Explore Capital Options!</h3>
      <p className="mx-auto mb-6 max-w-2xl text-slate-600">
        You've completed the onboarding process. Now you can explore different funding scenarios, view your cap table
        projections, and connect with our team to discuss your capital raise.
      </p>
      <div className="mx-auto grid max-w-2xl gap-4 md:grid-cols-2">
        {[
          {
            title: "What You Can Do Now",
            items: ["Adjust capital raise amount", "View pre/post-deal cap tables", "See AI improvement suggestions", "Submit capital raise request"],
          },
          {
            title: "What Happens Next",
            items: ["Advisor reviews your profile", "Initial call within 48 hours", "Customized term sheet prepared", "Begin capital raise process"],
          },
        ].map((section) => (
          <CompletionInfoCard key={section.title} title={section.title} items={section.items} />
        ))}
      </div>
    </div>
  );
}

function IntegrationCard({
  integration,
  isConnected,
  onConnect,
}: {
  integration: {
    name: string;
    icon: typeof Building2;
    description: string;
    benefits: string[];
  };
  isConnected: boolean;
  onConnect: () => void;
}) {
  const Icon = integration.icon;
  return (
    <Card className={`border-2 transition-all ${isConnected ? "border-emerald-300 bg-emerald-50" : "border-slate-200"}`}>
      <CardContent className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                isConnected ? "bg-emerald-600" : "bg-gradient-to-br from-indigo-600 to-purple-600"
              }`}
            >
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="mb-1 font-bold text-slate-900">{integration.name}</h4>
              <p className="mb-3 text-sm text-slate-600">{integration.description}</p>
              <div className="space-y-1">
                {integration.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {isConnected ? (
            <div className="flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-sm font-semibold text-white">
              <CheckCircle className="h-4 w-4" />
              Connected
            </div>
          ) : (
            <Button
              size="sm"
              onClick={onConnect}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              <LinkIcon className="mr-2 h-4 w-4" />
              Connect
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function DocumentUploadRow({
  name,
  description,
  isUploaded,
  onUpload,
}: {
  name: string;
  description: string;
  isUploaded: boolean;
  onUpload: () => void;
}) {
  return (
    <div className={`rounded-lg border-2 p-3 transition-all ${isUploaded ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isUploaded ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <FileText className="h-5 w-5 text-slate-400" />}
          <div>
            <p className="text-sm font-semibold text-slate-900">{name}</p>
            <p className="text-xs text-slate-600">{description}</p>
          </div>
        </div>
        {!isUploaded && (
          <Button
            size="sm"
            variant="outline"
            onClick={onUpload}
            className="border-indigo-300 text-indigo-700 hover:bg-indigo-50"
          >
            <Upload className="mr-1 h-4 w-4" />
            Upload
          </Button>
        )}
      </div>
    </div>
  );
}

function CompletionInfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="border-2 border-indigo-200 text-left">
      <CardContent className="p-6">
        <h4 className="mb-3 font-bold text-slate-900">{title}</h4>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
