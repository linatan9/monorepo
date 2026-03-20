import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Sparkles,
  CheckCircle,
  Clock,
  TrendingUp,
  Zap,
  Award,
  Shield,
  FileText,
  Briefcase as BriefcaseIcon,
  Building2,
  Package,
  ShoppingCart,
  Activity,
  Target,
  Mail,
  Calendar,
  MessageSquare,
  Send,
  Save,
} from "lucide-react";
import {
  Button,
  Input,
  Label,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@origen-kit/ui";

function WelcomeStep() {
  const features = [
    {
      icon: TrendingUp,
      title: "Loan Eligibility",
      desc: "See what loans you qualify for.",
      gradient: "from-indigo-600 to-indigo-700",
    },
    {
      icon: Zap,
      title: "Streamlined Process",
      desc: "We do the heavy lifting for you.",
      gradient: "from-purple-600 to-purple-700",
    },
    {
      icon: Award,
      title: "SBA Preferred",
      desc: "Trusted by thousands of businesses.",
      gradient: "from-blue-600 to-blue-700",
    },
  ];

  const badges = ["SBA Preferred Lender", "CDFI Certified", "BBB A+ Rated"];

  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl">
        <div className="mb-8 text-center sm:mb-12">
          <div className="mb-4 inline-block sm:mb-6">
            <div className="mx-auto flex h-20 w-20 flex-row items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-2xl shadow-indigo-500/30 sm:h-24 sm:w-24">
              <Sparkles className="h-10 w-10 text-white sm:h-12 sm:w-12" />
            </div>
          </div>

          <div className="mb-2 sm:mb-3">
            <span className="text-base font-semibold text-indigo-600 sm:text-lg">
              Powered by Lendistry Origen™
            </span>
          </div>

          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text px-4 text-4xl font-bold leading-tight text-transparent sm:text-5xl md:text-6xl">
            Get to Funded, Faster.
          </h1>
          <p className="mb-6 px-4 text-xl font-light text-slate-600 sm:mb-8 sm:text-2xl md:text-3xl">
            We'll Guide You the Entire Way
          </p>

          <div className="mx-4 flex inline-flex flex-row items-center gap-2 rounded-full border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 sm:px-6 sm:py-3">
            <CheckCircle className="h-4 w-4 flex-shrink-0 text-indigo-600 sm:h-5 sm:w-5" />
            <span className="text-sm font-medium text-slate-700 sm:text-base">
              Save hours: Upload documents → we prefill your application
            </span>
          </div>
        </div>

        <div className="mb-8 grid gap-4 px-4 sm:mb-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="cursor-default rounded-2xl border border-slate-200 bg-white p-5 shadow-lg transition-all hover:border-indigo-300 hover:shadow-xl sm:p-6"
            >
              <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} sm:mb-4 sm:h-12 sm:w-12`}
              >
                <feature.icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-slate-900 sm:text-lg">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-8 flex flex-col items-center justify-center gap-6 px-4">
          <div className="flex w-full max-w-2xl flex-col items-center gap-4">
            <div className="flex w-full flex-col items-stretch gap-4 sm:flex-row">
              <Button className="flex-1 transform rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-7 text-lg text-white shadow-xl transition-all hover:scale-[1.02] hover:from-indigo-700 hover:to-purple-700 hover:shadow-2xl">
                Let's Get Started
                <ArrowRightIcon />
              </Button>
              <Button className="flex-1 transform rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-8 py-7 text-lg text-white shadow-xl transition-all hover:scale-[1.02] hover:from-purple-700 hover:via-indigo-700 hover:to-purple-700 hover:shadow-2xl">
                <Sparkles className="mr-2 h-5 w-5" />
                Find a Match with LoanCompass™
              </Button>
            </div>

            <Button
              variant="outline"
              className="w-full rounded-2xl border-2 border-indigo-300 px-8 py-6 text-base text-indigo-700 shadow-lg transition-all hover:bg-indigo-50 hover:shadow-xl"
            >
              <LogInIcon />
              Already Have Account
            </Button>
          </div>

          <div className="flex flex-row items-center justify-center gap-3 text-sm text-slate-500">
            <span>We are here to help you succeed — today and tomorrow.</span>
          </div>
        </div>

        <div className="flex flex-row flex-wrap items-center justify-center gap-4 px-4 opacity-70 sm:gap-8">
          {badges.map((badge) => (
            <div
              key={badge}
              className="flex flex-row items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm"
            >
              <Shield className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GettingPreparedStep() {
  const documents = [
    "Bank statements (last 3 months)",
    "Business tax returns",
    "Profit & Loss statement",
    "Balance sheet",
    "Business license",
    "Articles of incorporation",
  ];

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 md:p-12">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-14 w-14 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 sm:mb-6 sm:h-16 sm:w-16">
            <FileText className="h-7 w-7 text-white sm:h-8 sm:w-8" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
            Getting Prepared
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            Gather these documents to speed up your application
          </p>
        </div>

        <div className="mb-8 grid gap-3 sm:grid-cols-2">
          {documents.map((doc) => (
            <div
              key={doc}
              className="flex flex-row items-center gap-3 rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-3 transition-colors hover:from-indigo-100 hover:to-purple-100 sm:p-4"
            >
              <CheckCircle className="h-5 w-5 flex-shrink-0 text-indigo-400" />
              <span className="text-sm text-slate-700 sm:text-base">{doc}</span>
            </div>
          ))}
        </div>

        <Button className="mb-4 w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-6 text-base text-white hover:from-indigo-700 hover:to-purple-700">
          <BriefcaseIcon className="mr-2 h-4 w-4" />
          Open Document Briefcase
        </Button>

        <p className="mb-6 text-center text-xs text-slate-500 sm:text-sm">
          Upload documents now or skip and upload later during the application
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="outline"
            className="flex-1 rounded-xl border-slate-300 py-6 text-base hover:bg-slate-50"
          >
            Back
          </Button>
          <Button
            variant="outline"
            className="flex-1 rounded-xl border-slate-300 py-6 text-base hover:bg-slate-50"
          >
            Skip For Now
          </Button>
          <Button className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-6 text-base text-white hover:from-indigo-700 hover:to-purple-700">
            Continue
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}

function BusinessIdentificationStep() {
  const [ein, setEin] = React.useState("12-3456789");
  const [businessName, setBusinessName] = React.useState(
    "Dizzion Systems Inc.",
  );
  const [address, setAddress] = React.useState(
    "2450 Colorado Ave, Santa Monica, CA 90404",
  );

  const isComplete = Boolean(ein && businessName && address);

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 md:p-12">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-14 w-14 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 sm:mb-6 sm:h-16 sm:w-16">
            <Building2Icon />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
            Let's identify your business
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            Enter your EIN and we'll auto-fill the rest
          </p>
        </div>

        <div className="mb-6 space-y-5 sm:mb-8 sm:space-y-6">
          <div className="relative">
            <Label className="mb-2 block text-sm font-semibold text-slate-900 sm:text-base">
              Employer Identification Number (EIN)
              <span className="ml-1 text-red-500">*</span>
            </Label>
            <Input
              placeholder="12-3456789"
              value={ein}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEin(e.target.value)
              }
              className="border-2 py-5 text-sm sm:py-6 sm:text-base"
            />
            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              We'll use this to verify your business and pre-fill information.
            </p>
          </div>

          <div className="relative">
            <Label className="mb-2 block text-sm font-semibold text-slate-900 sm:text-base">
              Legal Business Name
              <span className="ml-1 text-red-500">*</span>
            </Label>
            <Input
              placeholder="Your Business Inc."
              value={businessName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setBusinessName(e.target.value)
              }
              className="border-2 py-5 text-sm sm:py-6 sm:text-base"
            />
          </div>

          <div className="relative">
            <Label className="mb-2 block text-sm font-semibold text-slate-900 sm:text-base">
              Business Address
              <span className="ml-1 text-red-500">*</span>
            </Label>
            <Input
              placeholder="123 Main St, City, State ZIP"
              value={address}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAddress(e.target.value)
              }
              className="border-2 py-5 text-sm sm:py-6 sm:text-base"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="outline"
            className="flex-1 rounded-xl border-slate-300 py-5 text-sm hover:bg-slate-50 sm:py-6 sm:text-base"
          >
            Back
          </Button>
          <Button
            disabled={!isComplete}
            className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-5 text-sm text-white hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 sm:py-6 sm:text-base"
          >
            Continue
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}

function BusinessReviewStep() {
  const [editingKey, setEditingKey] = React.useState<string | null>(null);
  const [businessData, setBusinessData] = React.useState({
    legalName: "Acme Corporation LLC",
    entityType: "Limited Liability Company",
    address: "123 Main Street, Suite 400, New York, NY 10001",
    industry: "Restaurant (722511)",
  });

  const fields: {
    key: keyof typeof businessData;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: "legalName", label: "Legal Name", icon: Building2Icon },
    { key: "entityType", label: "Entity Type", icon: FileText },
    { key: "address", label: "Business Address", icon: MapPinIcon },
    { key: "industry", label: "Industry", icon: BriefcaseIcon },
  ];

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-3xl border border-slate-100 bg-white p-8 shadow-2xl md:p-12">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 flex-row items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 shadow-xl">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Verify & Review
          </h2>
          <p className="text-lg text-slate-600">
            Confirm your information — tap to edit any field
          </p>
        </div>

        <div className="mb-8 space-y-4">
          {fields.map((field) => {
            const Icon = field.icon;
            const isEditing = editingKey === field.key;

            if (isEditing) {
              return (
                <div
                  key={field.key}
                  className="rounded-xl border-2 border-blue-500 bg-blue-50 p-4"
                >
                  <Label className="mb-2 block text-sm text-slate-700">
                    {field.label}
                  </Label>
                  <div className="flex flex-row gap-2">
                    <Input
                      value={businessData[field.key]}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setBusinessData((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      className="bg-emerald-600 text-white"
                      onClick={() => setEditingKey(null)}
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={field.key}
                type="button"
                onClick={() => setEditingKey(field.key)}
                className="group w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-all hover:bg-slate-100"
              >
                <div className="flex flex-row items-start justify-between">
                  <div className="flex flex-1 flex-row items-start gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 flex-row items-center justify-center rounded-lg bg-white">
                      <Icon className="h-5 w-5 text-blue-700" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <Label className="mb-1 block text-sm text-slate-500">
                        {field.label}
                      </Label>
                      <p className="font-medium text-slate-900">
                        {businessData[field.key]}
                      </p>
                    </div>
                  </div>
                  <Edit2Icon />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mb-8 rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5">
          <div className="flex flex-row items-start gap-3">
            <LightbulbIcon />
            <div>
              <p className="mb-1 font-semibold text-slate-900">
                Smart Suggestion
              </p>
              <p className="text-sm text-slate-700">
                Most businesses like yours are classified as{" "}
                <span className="font-semibold">Restaurant (722511)</span>. Use
                this?
              </p>
              <div className="mt-3 flex flex-row gap-2">
                <Button size="sm" variant="outline" className="text-xs">
                  ✓ Yes
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  ✏️ Edit
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  🤷 Not sure? We'll help later
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="outline"
            className="flex-1 rounded-xl py-6 text-base"
          >
            Back
          </Button>
          <Button className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 py-6 text-base text-white hover:from-blue-700 hover:to-emerald-700">
            Continue
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}

function OwnershipKycStep() {
  const owners = [
    {
      name: "Alex Johnson",
      ownershipPercent: 60,
      detail: "Primary owner and managing member",
      status: "complete",
    },
    {
      name: "Jordan Smith",
      ownershipPercent: 40,
      detail: "Co-owner and CFO",
      status: "complete",
    },
  ];

  const totalOwnership = owners.reduce((sum, o) => sum + o.ownershipPercent, 0);

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 md:p-12">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-14 w-14 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 sm:mb-6 sm:h-16 sm:w-16">
            <Users />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
            Who owns the business?
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            List all owners with 10% or more ownership
          </p>
        </div>

        <div className="mb-6 space-y-4 sm:space-y-5">
          {owners.map((owner, index) => (
            <div
              key={owner.name}
              className="rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4 sm:p-5"
            >
              <div className="mb-3 flex flex-row items-center justify-between">
                <div className="flex flex-row items-center gap-3">
                  <div className="flex h-10 w-10 flex-row items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 sm:text-base">
                      {owner.name}
                    </p>
                    <p className="text-xs text-slate-600 sm:text-sm">
                      {owner.detail}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {owner.ownershipPercent}%
                  </span>
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                </div>
              </div>
              <div className="grid gap-3 text-xs text-slate-600 sm:grid-cols-2 sm:text-sm">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="font-semibold text-slate-800">KYC status</p>
                  <p>Government ID and identity checks completed.</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="font-semibold text-slate-800">
                    Credit authorization
                  </p>
                  <p>Consent to soft credit pull on file.</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6 rounded-xl bg-gradient-to-r from-slate-100 to-slate-200 p-4 sm:p-5">
          <div className="flex flex-row items-center justify-between">
            <span className="text-sm font-semibold text-slate-900 sm:text-base">
              Total Ownership
            </span>
            <span
              className={`text-xl font-bold sm:text-2xl ${
                totalOwnership === 100 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {totalOwnership}%
            </span>
          </div>
          {totalOwnership !== 100 && (
            <p className="mt-2 text-xs text-red-600 sm:text-sm">
              Total must equal 100%.
            </p>
          )}
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-600 sm:text-sm">
          Owner identities, roles, and ownership percentages are surfaced here
          in a simple, tappable summary. In the full experience this step gates
          final submission with KYC and credit authorization; in this UI pattern
          it’s kept static.
        </div>
      </div>
    </div>
  );
}

function FinancialUploadStep() {
  const bankStatements = [
    "Jan 2024 Bank Statement.pdf",
    "Feb 2024 Bank Statement.pdf",
    "Mar 2024 Bank Statement.pdf",
  ];
  const taxReturn = "2023 Business Tax Return.pdf";

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 md:p-12">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-14 w-14 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 sm:mb-6 sm:h-16 sm:w-16">
            <FileText className="h-7 w-7 text-white sm:h-8 sm:w-8" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
            Just upload — we’ll do the math
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            We extract revenue, expenses, and trends. You simply confirm.
          </p>
        </div>

        <div className="mb-6 rounded-xl border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-4 text-xs text-slate-700 sm:p-5 sm:text-sm">
          <div className="mb-1 flex flex-row items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <p className="font-semibold text-slate-900">
              Documents matched from your briefcase
            </p>
          </div>
          <p>
            We found bank statements and a recent tax return already stored and
            attached them here.
          </p>
        </div>

        <div className="mb-6 space-y-4 sm:space-y-6">
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-indigo-50/40 p-4 sm:p-6">
            <div className="mb-3 flex flex-row items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 flex-row items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 sm:h-12 sm:w-12">
                <FileText className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>
              <div className="flex flex-1 flex-row">
                <h3 className="mb-1 text-base font-semibold text-slate-900 sm:text-lg">
                  Bank Statements <span className="text-red-500">*</span>
                </h3>
                <p className="mb-3 text-xs text-slate-600 sm:text-sm">
                  Last 3 months required ({bankStatements.length}/3 uploaded).
                </p>
              </div>
            </div>
            <div className="mb-3 space-y-2">
              {bankStatements.map((name) => (
                <div
                  key={name}
                  className="flex flex-row items-center gap-2 rounded-lg border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-2 text-xs sm:text-sm"
                >
                  <CheckCircle className="h-4 w-4 flex-shrink-0 text-indigo-600" />
                  <span className="flex-1 truncate font-medium text-slate-800">
                    {name}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <BriefcaseIcon className="h-3 w-3" />
                    Briefcase
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 text-xs sm:flex-row sm:text-sm">
              <Button
                variant="outline"
                className="flex-1 border-indigo-300 text-indigo-700 hover:bg-indigo-50"
              >
                Attach more from briefcase
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-indigo-300 text-indigo-700 hover:bg-indigo-50"
              >
                Upload additional files
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-purple-50/40 p-4 sm:p-6">
            <div className="mb-3 flex flex-row items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 flex-row items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 sm:h-12 sm:w-12">
                <FileText className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>
              <div className="flex flex-1 flex-row">
                <h3 className="mb-1 text-base font-semibold text-slate-900 sm:text-lg">
                  Tax Return
                  <span className="ml-2 text-xs font-normal text-slate-500">
                    (optional)
                  </span>
                </h3>
                <p className="mb-3 text-xs text-slate-600 sm:text-sm">
                  Strengthens your application and can improve your offer.
                </p>
              </div>
            </div>

            <div className="mb-3 flex flex-row items-center gap-2 rounded-lg border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50 p-2 text-xs sm:text-sm">
              <CheckCircle className="h-4 w-4 flex-shrink-0 text-purple-600" />
              <span className="flex-1 truncate font-medium text-slate-800">
                {taxReturn}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                <BriefcaseIcon className="h-3 w-3" />
                Briefcase
              </span>
            </div>

            <div className="flex flex-col gap-2 text-xs sm:flex-row sm:text-sm">
              <Button
                variant="outline"
                className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50"
              >
                Attach different file
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50"
              >
                Upload manually
              </Button>
            </div>
          </div>
        </div>

        <div className="mb-6 rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-xs text-slate-700 sm:p-5 sm:text-sm">
          <div className="mb-2 flex flex-row items-center gap-2">
            <Mail className="h-4 w-4 text-blue-600" />
            <p className="font-semibold text-slate-900">
              Need help from your CPA?
            </p>
          </div>
          <p className="mb-3">
            You can send them a secure upload link so they can drop documents
            directly into your briefcase.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            Email my CPA
          </Button>
        </div>
      </div>
    </div>
  );
}

function IntegrationsStep() {
  const integrations = [
    {
      id: "plaid",
      name: "Plaid Banking",
      description:
        "Connect your business bank accounts for instant verification.",
      color: "from-blue-500 to-blue-600",
      icon: Building2,
    },
    {
      id: "erp",
      name: "ERP / Accounting",
      description: "QuickBooks, Xero, or other accounting systems.",
      color: "from-emerald-500 to-emerald-600",
      icon: Package,
    },
    {
      id: "amazon",
      name: "Amazon Seller Central",
      description: "Link marketplace sales for revenue visibility.",
      color: "from-orange-500 to-orange-600",
      icon: ShoppingCart,
    },
    {
      id: "shopify",
      name: "Shopify",
      description: "Sync your ecommerce storefront and sales.",
      color: "from-purple-500 to-purple-600",
      icon: ShoppingCart,
    },
  ];

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-3xl border border-slate-100 bg-white p-8 shadow-2xl md:p-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-emerald-100">
            <MessageSquare className="h-8 w-8 text-blue-700" />
          </div>
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Connect your business
          </h2>
          <p className="mb-4 text-lg text-slate-600">
            Link accounts for faster verification and better rates.
          </p>
          <div className="flex inline-flex flex-row items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 sm:text-sm">
            +2 pts to your business score for each connection (demo).
          </div>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {integrations.map((integration) => {
            const Icon = integration.icon;
            return (
              <div
                key={integration.id}
                className="rounded-xl border-2 border-slate-200 bg-white p-5 transition-all hover:border-emerald-400 hover:shadow-md"
              >
                <div className="mb-3 flex flex-row items-start gap-4">
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${integration.color}`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-900 sm:text-lg">
                      {integration.name}
                    </p>
                    <p className="text-xs text-slate-600 sm:text-sm">
                      {integration.description}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="mt-2 w-full text-xs sm:text-sm"
                >
                  Connect
                </Button>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-600 sm:text-sm">
          Connections are optional in this UI pattern but demonstrate how
          banking, accounting, and commerce systems can flow directly into
          underwriting. In production this step would show real connection
          states and score impact.
        </div>
      </div>
    </div>
  );
}

function LbsScoreStep() {
  const score = 82;
  const metrics = [
    {
      label: "Revenue stability",
      value: 92,
      color: "from-emerald-500 to-emerald-600",
      icon: TrendingUp,
    },
    {
      label: "Cash flow",
      value: 85,
      color: "from-blue-500 to-blue-600",
      icon: DollarSignIcon,
    },
    {
      label: "Industry performance",
      value: 89,
      color: "from-purple-500 to-purple-600",
      icon: Activity,
    },
    {
      label: "Loan strength",
      value: 82,
      color: "from-amber-500 to-amber-600",
      icon: Award,
    },
  ];

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-3xl border border-slate-100 bg-white p-8 shadow-2xl md:p-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-blue-100">
            <Activity className="h-8 w-8 text-emerald-700" />
          </div>
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Your business score
          </h2>
          <p className="text-lg text-slate-600">
            A simple way to see how ready you are for funding.
          </p>
        </div>

        <div className="mb-8 rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 p-8 text-center text-white shadow-xl">
          <p className="mb-2 text-lg opacity-90">Current score</p>
          <p className="mb-2 text-7xl font-bold">{score}</p>
          <p className="text-xl opacity-90">Strong foundation</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="mb-3 flex flex-row items-center justify-between">
                  <div className="flex flex-row items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${metric.color}`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-slate-900 sm:text-base">
                      {metric.label}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    {metric.value}
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PurposePlansStep() {
  const [purpose] = React.useState("Business Expansion");
  const [description] = React.useState(
    "We plan to use the funds to expand our second location, upgrade kitchen equipment, and invest in local marketing. This will help us serve more customers, reduce wait times, and increase monthly revenue by an estimated 30–40% over the next 12 months.",
  );

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 md:p-12">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-14 w-14 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 sm:mb-6 sm:h-16 sm:w-16">
            <Target className="h-7 w-7 text-white sm:h-8 sm:w-8" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
            What will you use the funds for?
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            Select your primary use and capture a clear, lender‑ready story.
          </p>
        </div>

        <div className="mb-6 space-y-4 sm:space-y-6">
          <div>
            <Label className="mb-3 block text-sm font-semibold text-slate-900 sm:text-base">
              Primary use of funds
            </Label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
              {[
                "Working Capital",
                "Equipment Purchase",
                "Business Expansion",
                "Inventory Purchase",
              ].map((option) => (
                <button
                  key={option}
                  className={`rounded-xl border-2 px-3 py-3 text-xs font-medium sm:px-4 sm:py-4 sm:text-sm ${
                    purpose === option
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 text-slate-700 hover:border-indigo-300"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex flex-row items-center justify-between">
              <Label className="text-sm font-semibold text-slate-900 sm:text-base">
                Project description
              </Label>
              <Button
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-xs text-white hover:from-purple-700 hover:to-pink-700"
              >
                <Sparkles className="mr-1 h-3 w-3" />
                AI example
              </Button>
            </div>
            <div className="min-h-[180px] rounded-xl border-2 border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 sm:min-h-[220px] sm:text-sm">
              {description}
            </div>
            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              {description.split(" ").length} words • aim for 100‑200 words for
              best context.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoanOfferStep() {
  const loanTypes = [
    {
      id: "sba",
      name: "SBA Loan",
      description: "Government‑backed, lowest rates, longest terms.",
      rate: "6.75%",
      amount: "$500,000",
      term: "Up to 25 years",
      badge: "Most popular",
    },
    {
      id: "conventional",
      name: "Conventional Loan",
      description: "Flexible terms, faster approval, versatile use.",
      rate: "7.99%",
      amount: "$300,000",
      term: "Up to 15 years",
      badge: "Flexible",
    },
    {
      id: "revenue",
      name: "Revenue‑Based",
      description: "Fast approval, repaid as a % of revenue.",
      rate: "Factor 1.15",
      amount: "$150,000",
      term: "Est. 3–5 years",
      badge: "Fastest",
    },
  ];

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl space-y-6">
        <div className="text-center">
          <h2 className="mb-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Choose your loan type
          </h2>
          <p className="text-lg text-slate-600">
            Offers below are aligned to your business profile and score.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {loanTypes.map((offer) => (
            <Card key={offer.id} className="relative border-2 border-slate-200">
              <CardContent className="space-y-3 p-5">
                {offer.badge && (
                  <span className="absolute -top-3 right-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-1 text-[11px] font-semibold text-white">
                    {offer.badge}
                  </span>
                )}
                <div className="mt-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {offer.name}
                  </p>
                  <p className="text-xs text-slate-600">{offer.description}</p>
                </div>
                <div className="space-y-1 text-xs text-slate-700">
                  <div className="flex flex-row justify-between">
                    <span className="text-slate-500">Rate</span>
                    <span className="font-semibold">{offer.rate}</span>
                  </div>
                  <div className="flex flex-row justify-between">
                    <span className="text-slate-500">Amount</span>
                    <span className="font-semibold">{offer.amount}</span>
                  </div>
                  <div className="flex flex-row justify-between">
                    <span className="text-slate-500">Term</span>
                    <span className="font-semibold">{offer.term}</span>
                  </div>
                </div>
                <Button className="mt-1 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-xs text-white hover:from-indigo-700 hover:to-purple-700">
                  Select {offer.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function SmartChecklistStep() {
  const items = [
    {
      label: "Business information",
      detail: "Verified automatically.",
      status: "verified",
    },
    {
      label: "Bank statements",
      detail: "3 months provided.",
      status: "verified",
    },
    {
      label: "Ownership details",
      detail: "2 owners confirmed.",
      status: "verified",
    },
    {
      label: "Use of funds",
      detail: "Complete description.",
      status: "verified",
    },
    { label: "Loan selection", detail: "Offer accepted.", status: "verified" },
    { label: "Tax returns", detail: "Optional document.", status: "waiting" },
  ];
  const verified = items.filter((i) => i.status === "verified").length;
  const total = items.length;

  const statusBg = (status: string) => {
    if (status === "verified") return "border-emerald-200 bg-emerald-50";
    if (status === "waiting") return "border-amber-200 bg-amber-50";
    return "border-slate-200 bg-slate-50";
  };

  const statusIcon = (status: string) => {
    if (status === "verified")
      return <CheckCircle className="h-5 w-5 text-emerald-600" />;
    if (status === "waiting")
      return <Clock className="h-5 w-5 text-amber-600" />;
    return <AlertCircleIcon />;
  };

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-3xl border border-slate-100 bg-white p-8 shadow-2xl md:p-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 flex-row items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-blue-100">
            <CheckCircle className="h-8 w-8 text-emerald-700" />
          </div>
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Final checklist
          </h2>
          <p className="mb-6 text-lg text-slate-600">
            Almost ready to submit — review your progress.
          </p>

          <div className="flex inline-flex flex-row items-center gap-3 rounded-full border border-emerald-200 bg-gradient-to-r from-emerald-50 to-blue-50 px-6 py-3">
            <span className="text-3xl font-bold text-emerald-600">
              {verified}/{total}
            </span>
            <span className="text-sm font-medium text-slate-700">
              Items complete
            </span>
          </div>
        </div>

        <div className="mb-6 space-y-3">
          {items.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-xl border-2 p-4 ${statusBg(item.status)}`}
            >
              {statusIcon(item.status)}
              <div>
                <p className="text-sm font-semibold text-slate-900 sm:text-base">
                  {item.label}
                </p>
                <p className="text-xs text-slate-600 sm:text-sm">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6 rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-blue-50 p-4 text-xs text-slate-700 sm:text-sm">
          <div className="mb-1 flex flex-row items-start gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            <div>
              <p className="font-semibold text-slate-900">Ready to submit</p>
              <p>
                All required items are complete. You can submit now or save and
                finish later.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="outline"
            className="flex-1 rounded-xl py-6 text-base"
          >
            <Save className="mr-2 h-4 w-4" />
            Save progress
          </Button>
          <Button
            variant="outline"
            className="flex-1 rounded-xl py-6 text-base"
          >
            Back
          </Button>
          <Button className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 py-6 text-base text-white hover:from-blue-700 hover:to-emerald-700">
            <Send className="mr-2 h-5 w-5" />
            Submit application
          </Button>
        </div>
      </div>
    </div>
  );
}

function SubmitCelebrateStep() {
  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-2xl md:p-12">
        <div className="mx-auto mb-6 flex h-24 w-24 flex-row items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-blue-600 to-purple-600 text-white shadow-2xl">
          <Sparkles className="h-12 w-12" />
        </div>
        <h2 className="mb-4 bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
          Application submitted! 🎉
        </h2>
        <p className="mb-6 text-lg text-slate-600">
          You’re one step closer to funding your growth.
        </p>
        <div className="mb-6 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-5 text-sm text-slate-700">
          <div className="mb-2 flex flex-row items-center justify-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            <p className="font-semibold text-slate-900">
              Your application is now under review.
            </p>
          </div>
          <p>
            Your information is locked in for the next 14 days. A lending
            advisor will reach out within one business day.
          </p>
        </div>
        <div className="grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
          <div className="rounded-xl border-2 border-emerald-200 bg-white p-5">
            <Calendar className="mx-auto mb-3 h-8 w-8 text-emerald-600" />
            <p className="mb-2 font-semibold text-slate-900">Next steps</p>
            <p className="mb-3 text-sm text-slate-600">
              Schedule time with your advisor to review terms and conditions.
            </p>
            <Button className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
              Schedule a call
            </Button>
          </div>
          <div className="rounded-xl border-2 border-blue-200 bg-white p-5">
            <MessageSquare className="mx-auto mb-3 h-8 w-8 text-blue-600" />
            <p className="mb-2 font-semibold text-slate-900">Questions?</p>
            <p className="mb-3 text-sm text-slate-600">
              Message your advisor any time for quick clarification.
            </p>
            <Button variant="outline" className="w-full">
              Send a message
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdvisorDashboardStep() {
  const timeline = [
    { step: "Application submitted", date: "2026‑01‑15", status: "completed" },
    { step: "Under review", date: "2026‑01‑16", status: "completed" },
    {
      step: "Additional docs requested",
      date: "2026‑01‑18",
      status: "completed",
    },
    { step: "Underwriting", date: "In progress", status: "active" },
    { step: "Final approval", date: "Pending", status: "pending" },
    { step: "Funding", date: "Pending", status: "pending" },
  ];

  const documents = [
    { name: "Loan agreement", type: "PDF" },
    { name: "Business plan", type: "PDF" },
    { name: "Financial statements", type: "PDF" },
  ];

  return (
    <div className="flex min-h-[520px] flex-row items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 p-4 sm:p-6">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Loan application dashboard
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              See what your advisor sees once your application is in review.
            </p>
          </div>
          <Button variant="outline" className="gap-2 text-sm">
            <HomeIcon />
            Back to hub
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-2 border-indigo-200 bg-gradient-to-br from-white to-indigo-50/40 md:col-span-2">
            <CardHeader>
              <CardTitle>Your advisor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex flex-row items-start gap-4">
                <div className="flex h-16 w-16 flex-row items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-xl font-bold text-white">
                  MC
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900">
                    Michael Chen
                  </p>
                  <p className="text-sm text-slate-600">
                    Senior lending specialist
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    8+ years of experience in small‑business lending.
                  </p>
                </div>
              </div>
              <div className="flex flex-row flex-wrap gap-2">
                <Button
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                >
                  <MessageSquare className="h-4 w-4" />
                  Message
                </Button>
                <Button size="sm" variant="outline" className="gap-2">
                  <PhoneIcon />
                  Call
                </Button>
                <Button size="sm" variant="outline" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Schedule meeting
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-slate-200">
            <CardHeader>
              <CardTitle className="text-base">Quick actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="flex w-full items-center justify-start gap-2"
              >
                <Clock className="h-4 w-4" />
                Track application
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex w-full items-center justify-start gap-2"
              >
                <HistoryIcon />
                View history
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex w-full items-center justify-start gap-2"
              >
                <DownloadIcon />
                Download documents
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-2 border-slate-200">
            <CardHeader>
              <CardTitle>Funding timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((item) => (
                  <div
                    key={item.step}
                    className="flex flex-row items-start gap-3"
                  >
                    <div
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                        item.status === "completed"
                          ? "bg-emerald-100"
                          : item.status === "active"
                            ? "bg-blue-100"
                            : "bg-slate-100"
                      }`}
                    >
                      {item.status === "completed" ? (
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          item.status === "completed"
                            ? "text-slate-900"
                            : item.status === "active"
                              ? "text-blue-900"
                              : "text-slate-500"
                        }`}
                      >
                        {item.step}
                      </p>
                      <p className="text-xs text-slate-600">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-2 border-slate-200">
              <CardHeader>
                <CardTitle>Documents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {documents.map((doc) => (
                  <div
                    key={doc.name}
                    className="flex flex-row items-center justify-between rounded-lg bg-slate-50 p-3"
                  >
                    <div className="flex flex-row items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-600" />
                      <span className="text-sm text-slate-900">{doc.name}</span>
                    </div>
                    <Button size="sm" variant="ghost">
                      <DownloadIcon />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

const steps = [
  { id: 1, label: "Getting Prepared", component: GettingPreparedStep },
  {
    id: 2,
    label: "Business Identification",
    component: BusinessIdentificationStep,
  },
  { id: 3, label: "Business Review", component: BusinessReviewStep },
  { id: 4, label: "Ownership & KYC", component: OwnershipKycStep },
  { id: 5, label: "Financial Upload", component: FinancialUploadStep },
  { id: 6, label: "Integrations", component: IntegrationsStep },
  { id: 7, label: "LBS Score", component: LbsScoreStep },
  { id: 8, label: "Purpose & Plans", component: PurposePlansStep },
  { id: 9, label: "Loan Offer", component: LoanOfferStep },
  { id: 10, label: "Smart Checklist", component: SmartChecklistStep },
  { id: 11, label: "Submit & Celebrate", component: SubmitCelebrateStep },
  { id: 12, label: "Advisor Dashboard", component: AdvisorDashboardStep },
];

interface LoanApplicationFlowProps {
  initialStep?: number;
}

function LoanApplicationFlow({ initialStep = 0 }: LoanApplicationFlowProps) {
  const [currentStep, setCurrentStep] = React.useState(initialStep);

  React.useEffect(() => {
    setCurrentStep(initialStep);
  }, [initialStep]);

  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const safeIndex = Math.min(Math.max(currentStep, 0), totalSteps - 1);
  const step = steps[safeIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30">
      <div className="fixed inset-x-0 top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-row items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex flex-row items-center gap-3">
            <div className="flex h-10 w-10 flex-row items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Lendistry Origen
              </p>
              <p className="text-sm font-semibold text-slate-900">
                Loan Application Flow
              </p>
            </div>
          </div>

          <div className="flex hidden flex-1 flex-row items-center gap-3 sm:flex">
            <div className="flex flex-1 flex-row">
              <div className="mb-1 flex flex-row items-center justify-between text-[11px] text-slate-600">
                <span>
                  Step {safeIndex + 1} / {totalSteps}
                </span>
                <span>{step.label}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-row items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="hidden border-indigo-200 hover:bg-indigo-50 sm:inline-flex"
            >
              <BriefcaseIcon className="mr-2 h-4 w-4" />
              Documents
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm hover:from-indigo-700 hover:to-purple-700"
            >
              Save progress
            </Button>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 pt-20 sm:px-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4 xl:col-span-3">
          <Card className="border-2 border-indigo-100 bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-xl">
            <CardContent className="space-y-4 p-6">
              <div className="flex flex-row items-center gap-3">
                <div className="flex h-12 w-12 flex-row items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <MessageSquareIcon />
                </div>
                <div>
                  <p className="text-xs text-white/80">Origen Guide</p>
                  <p className="text-base font-semibold">
                    Step-by-step support
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/90">
                This Storybook page mirrors the loan application flow UI so you
                can inspect each step’s layout without live data or APIs.
              </p>
              <div className="rounded-xl bg-white/10 p-4 text-xs leading-relaxed text-white/85">
                Use the individual stories to jump directly into a specific step
                and review its interaction patterns and visual treatment.
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8 xl:col-span-9">
          <step.component />

          <div className="mt-4 flex flex-row justify-end gap-2 text-xs">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev))
              }
              disabled={safeIndex === 0}
              className="min-w-[90px]"
            >
              Back
            </Button>
            <Button
              size="sm"
              onClick={() =>
                setCurrentStep((prev) =>
                  prev < totalSteps - 1 ? prev + 1 : prev,
                )
              }
              disabled={safeIndex === totalSteps - 1}
              className="min-w-[90px] bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700"
            >
              {currentStep === totalSteps - 1 ? "End of flow" : "Next step"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const meta: Meta<typeof LoanApplicationFlow> = {
  title: "Examples/Loan Application Flow",
  parameters: {
    docs: {
      description: {
        component:
          "A visual clone of the borrower loan application flow, step by step, with UI only and no production logic.",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof LoanApplicationFlow>;

export const LoanApplicationFlowOverview: Story = {
  name: "Loan Application Flow",
  render: (args) => <LoanApplicationFlow {...args} />,
  args: {
    initialStep: 0,
  },
};

export const StepWelcome: Story = {
  name: "Step 1 – Welcome",
  render: () => <WelcomeStep />,
};

export const StepGettingPrepared: Story = {
  name: "Step 2 – Getting Prepared",
  render: () => <GettingPreparedStep />,
};

export const StepBusinessIdentification: Story = {
  name: "Step 3 – Business Identification",
  render: () => <BusinessIdentificationStep />,
};

export const StepBusinessReview: Story = {
  name: "Step 4 – Business Review",
  render: () => <BusinessReviewStep />,
};

// Placeholder stories for the remaining steps – these should be filled out
// by porting the JSX from the remaining prototype components when you're ready.
export const StepOwnershipKYC: Story = {
  name: "Step 5 – Ownership & KYC",
  render: () => <OwnershipKycStep />,
};

export const StepFinancialUpload: Story = {
  name: "Step 6 – Financial Upload",
  render: () => <FinancialUploadStep />,
};

export const StepIntegrations: Story = {
  name: "Step 7 – Integrations",
  render: () => <IntegrationsStep />,
};

export const StepLbsScore: Story = {
  name: "Step 8 – LBS Score",
  render: () => <LbsScoreStep />,
};

export const StepPurposePlans: Story = {
  name: "Step 9 – Purpose & Plans",
  render: () => <PurposePlansStep />,
};

export const StepLoanOffer: Story = {
  name: "Step 10 – Loan Offer",
  render: () => <LoanOfferStep />,
};

export const StepSmartChecklist: Story = {
  name: "Step 11 – Smart Checklist",
  render: () => <SmartChecklistStep />,
};

export const StepSubmitCelebrate: Story = {
  name: "Step 12 – Submit & Celebrate",
  render: () => <SubmitCelebrateStep />,
};

export const StepAdvisorDashboard: Story = {
  name: "Step 13 – Advisor Dashboard",
  render: () => <AdvisorDashboardStep />,
};

function ArrowRightIcon() {
  return (
    <span className="ml-2 inline-flex h-4 w-4 items-center justify-center align-middle">
      →
    </span>
  );
}

function LogInIcon() {
  return (
    <span className="mr-2 inline-flex h-4 w-4 items-center justify-center align-middle">
      ⎆
    </span>
  );
}

function Building2Icon() {
  return (
    <span className="inline-block h-7 w-7 rounded-lg bg-indigo-500 text-center text-white">
      🏢
    </span>
  );
}

function MapPinIcon() {
  return <span className="inline-block h-5 w-5 text-blue-600">📍</span>;
}

function MessageSquareIcon() {
  return <span className="inline-block h-5 w-5 text-white">💬</span>;
}

function Edit2Icon() {
  return (
    <span className="mt-3 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs text-slate-400 group-hover:text-blue-600">
      ✏️
    </span>
  );
}

function LightbulbIcon() {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs text-amber-600">
      💡
    </span>
  );
}

function Users() {
  return <span className="inline-block h-7 w-7 text-white">👥</span>;
}

function DollarSignIcon() {
  return <span className="inline-block h-5 w-5 text-white">$</span>;
}

function AlertCircleIcon() {
  return <span className="inline-block h-5 w-5 text-red-600">!</span>;
}

function HomeIcon() {
  return <span className="inline-block h-4 w-4 text-slate-700">⌂</span>;
}

function PhoneIcon() {
  return <span className="inline-block h-4 w-4 text-slate-700">📞</span>;
}

function HistoryIcon() {
  return <span className="inline-block h-4 w-4 text-slate-700">⏱</span>;
}

function DownloadIcon() {
  return <span className="inline-block h-4 w-4 text-slate-700">⬇</span>;
}
