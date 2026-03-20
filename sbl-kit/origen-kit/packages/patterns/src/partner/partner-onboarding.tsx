import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogClose,
  DialogContent,
  Badge,
  ScrollArea,
  cn,
} from "@origen-kit/ui";
import { LabeledInput } from "../form/labeled-input";

// --- Types (mirror prototype logic) ---

export interface PartnerOnboardingChecklistItem {
  id: string;
  label: string;
  required: boolean;
  completed: boolean;
}

export interface PartnerOnboardingType {
  id: string;
  label: string;
  description: string;
  /** Icon element, e.g. <Building2 className="w-6 h-6 text-white" /> */
  icon: React.ReactNode;
  color: string;
  checklist: PartnerOnboardingChecklistItem[];
}

export interface PartnerOnboardingData {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  experience?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  ein?: string;
  license?: string;
}

export interface PartnerOnboardingCompletePayload {
  partnerType: string;
  partnerData: PartnerOnboardingData;
  checklist: PartnerOnboardingChecklistItem[];
}

const STEP_TITLES = [
  "Choose Partner Type",
  "Basic Information",
  "Verify Documents",
  "Verify Email",
  "Complete Setup",
  "Welcome Aboard!",
];

/** Default partner type config (no icons). Consumer adds icon: ReactNode per type. */
export const DEFAULT_PARTNER_TYPES_CONFIG: Omit<
  PartnerOnboardingType,
  "icon"
>[] = [
  {
    id: "broker",
    label: "Loan Broker",
    description: "Submit applications for multiple clients",
    color: "from-blue-600 to-indigo-700",
    checklist: [
      {
        id: "license",
        label: "Upload broker license",
        required: true,
        completed: false,
      },
      { id: "ein", label: "Provide EIN", required: true, completed: false },
      {
        id: "banking",
        label: "Set up commission banking",
        required: true,
        completed: false,
      },
      {
        id: "training",
        label: "Complete broker training (45 min)",
        required: true,
        completed: false,
      },
      {
        id: "agreement",
        label: "Sign broker agreement",
        required: true,
        completed: false,
      },
      {
        id: "products",
        label: "Review loan products",
        required: false,
        completed: false,
      },
    ],
  },
  {
    id: "referral",
    label: "Referral Partner",
    description: "Refer clients and earn commissions",
    color: "from-purple-600 to-indigo-700",
    checklist: [
      {
        id: "profile",
        label: "Complete partner profile",
        required: true,
        completed: false,
      },
      {
        id: "banking",
        label: "Set up commission banking",
        required: true,
        completed: false,
      },
      {
        id: "training",
        label: "Watch quick start video (15 min)",
        required: true,
        completed: false,
      },
      {
        id: "agreement",
        label: "Sign referral agreement",
        required: true,
        completed: false,
      },
      {
        id: "materials",
        label: "Download marketing materials",
        required: false,
        completed: false,
      },
    ],
  },
  {
    id: "advisor",
    label: "Financial Advisor",
    description: "Provide financing solutions to clients",
    color: "from-emerald-600 to-teal-700",
    checklist: [
      {
        id: "credentials",
        label: "Upload advisor credentials",
        required: true,
        completed: false,
      },
      {
        id: "profile",
        label: "Complete advisor profile",
        required: true,
        completed: false,
      },
      {
        id: "banking",
        label: "Set up commission banking",
        required: true,
        completed: false,
      },
      {
        id: "training",
        label: "Complete advisor certification (60 min)",
        required: true,
        completed: false,
      },
      {
        id: "agreement",
        label: "Sign advisor agreement",
        required: true,
        completed: false,
      },
      {
        id: "compliance",
        label: "Review compliance guidelines",
        required: true,
        completed: false,
      },
    ],
  },
];

const defaultPartnerData: PartnerOnboardingData = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  experience: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  ein: "",
  license: "",
};

export interface PartnerOnboardingProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete?: (payload: PartnerOnboardingCompletePayload) => void;
  /** Partner type options (broker, referral, advisor) with icon and checklist */
  partnerTypes: PartnerOnboardingType[];
  /** Optional AI tips per type and checklist item id. Use "basicInfo" for step 2 (Basic Information) tip. */
  aiTips?: Record<string, Record<string, string>>;
  /** Optional icon in header, e.g. <Sparkles className="w-6 h-6" /> */
  headerIcon?: React.ReactNode;
  /** Optional icon next to "Tip" on Basic Information step, e.g. <Lightbulb /> */
  tipIcon?: React.ReactNode;
  /** Step 2: custom content (e.g. DocumentVerification). If not provided, shows placeholder + "Mark as verified". */
  renderDocumentStep?: (props: {
    partnerType: string;
    onComplete: () => void;
    documentsVerified: boolean;
  }) => React.ReactNode;
  /** Called when user clicks "Watch Interactive Guide" or "Replay Guide" */
  onWatchGuide?: () => void;
}

export function PartnerOnboarding({
  open,
  onOpenChange,
  onComplete,
  partnerTypes,
  aiTips = {},
  headerIcon,
  renderDocumentStep,
  onWatchGuide,
  tipIcon,
}: PartnerOnboardingProps) {
  const [step, setStep] = React.useState(0);
  const [partnerType, setPartnerType] = React.useState("");
  const [partnerData, setPartnerData] =
    React.useState<PartnerOnboardingData>(defaultPartnerData);
  const [checklist, setChecklist] = React.useState<
    PartnerOnboardingChecklistItem[]
  >([]);
  const [aiTip, setAiTip] = React.useState("");
  const [validationErrors, setValidationErrors] = React.useState<
    Record<string, string>
  >({});
  const [emailVerified, setEmailVerified] = React.useState(false);
  const [verificationSent, setVerificationSent] = React.useState(false);
  const [documentsVerified, setDocumentsVerified] = React.useState(false);

  const selectedType = partnerTypes.find((t) => t.id === partnerType);

  React.useEffect(() => {
    if (partnerType && selectedType && step > 0) {
      setChecklist(
        selectedType.checklist.map((item) => ({ ...item, completed: false })),
      );
    }
  }, [partnerType, step]);

  React.useEffect(() => {
    if (!partnerType || !aiTips[partnerType]) return;
    const tips = aiTips[partnerType];
    const nextIncomplete = checklist.find((item) => !item.completed);
    if (nextIncomplete) {
      setAiTip(tips[nextIncomplete.id] || tips["0"] || "");
    } else {
      setAiTip(
        tips["_done"] ||
          "Amazing work! You're all set up and ready to start earning.",
      );
    }
  }, [partnerType, checklist, aiTips]);

  const getProgress = () => {
    if (checklist.length === 0) return 0;
    const completed = checklist.filter((i) => i.completed).length;
    return Math.round((completed / checklist.length) * 100);
  };

  const canProceedFromChecklist = () => {
    const required = checklist.filter((i) => i.required);
    return required.every((i) => i.completed);
  };

  const toggleChecklistItem = (itemId: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const validateField = (field: string, value: string) => {
    const errors = { ...validationErrors };
    if (field === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) errors.email = "Email is required";
      else if (!emailRegex.test(value))
        errors.email = "Please enter a valid email address";
      else delete errors.email;
    } else if (field === "businessName") {
      errors.businessName = !value ? "Business name is required" : "";
      if (!errors.businessName) delete errors.businessName;
    } else if (field === "contactName") {
      errors.contactName = !value ? "Contact name is required" : "";
      if (!errors.contactName) delete errors.contactName;
    } else if (field === "phone") {
      const phoneRegex = /^[\d\-\+\s\(\)]{10,}$/;
      errors.phone =
        value && !phoneRegex.test(value)
          ? "Please enter a valid phone number"
          : "";
      if (!errors.phone) delete errors.phone;
    } else if (field === "ein") {
      const einRegex = /^\d{2}-?\d{7}$/;
      errors.ein =
        value && !einRegex.test(value)
          ? "Please enter a valid EIN (XX-XXXXXXX)"
          : "";
      if (!errors.ein) delete errors.ein;
    }
    setValidationErrors(errors);
    return !errors[field];
  };

  const handleEmailVerification = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(partnerData.email)) {
      validateField("email", partnerData.email);
      return;
    }
    setVerificationSent(true);
    setTimeout(() => setEmailVerified(true), 2000);
  };

  const getPartnerFields = (): string[] => {
    const base = [
      "businessName",
      "contactName",
      "phone",
      "address",
      "city",
      "state",
      "zip",
    ];
    const byType: Record<string, string[]> = {
      broker: ["ein", "license", "phone"],
      referral: ["phone"],
      advisor: ["license", "phone"],
    };
    return [...base, ...(byType[partnerType] || [])];
  };

  const progressPercent =
    step === 2 ? getProgress() : Math.round(((step + 1) / 6) * 100);

  const canContinue =
    (step === 0 && !!partnerType) ||
    (step === 1 &&
      !!partnerData.businessName &&
      !!partnerData.contactName &&
      !!partnerData.email) ||
    (step === 2 && documentsVerified) ||
    (step === 3 && emailVerified) ||
    (step === 4 && canProceedFromChecklist()) ||
    step === 5;

  const handleNext = () => {
    if (step === 0 && !partnerType) return;
    if (step === 1) {
      let hasErrors = false;
      if (!partnerData.businessName) {
        validateField("businessName", "");
        hasErrors = true;
      }
      if (!partnerData.contactName) {
        validateField("contactName", "");
        hasErrors = true;
      }
      if (!partnerData.email) {
        validateField("email", "");
        hasErrors = true;
      }
      if (
        hasErrors ||
        !partnerData.businessName ||
        !partnerData.contactName ||
        !partnerData.email
      )
        return;
    }
    if (step === 2 && !documentsVerified) return;
    if (step === 3 && !emailVerified) return;
    if (step === 4 && !canProceedFromChecklist()) return;

    if (step < 5) {
      setStep(step + 1);
    } else {
      onComplete?.({
        partnerType,
        partnerData,
        checklist,
      });
      handleClose();
    }
  };

  const handleClose = () => onOpenChange(false);

  React.useEffect(() => {
    if (!open) {
      setStep(0);
      setPartnerType("");
      setPartnerData({ ...defaultPartnerData });
      setChecklist([]);
      setEmailVerified(false);
      setVerificationSent(false);
      setDocumentsVerified(false);
      setValidationErrors({});
      setAiTip("");
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex max-h-[90vh] max-w-4xl flex-col gap-0 overflow-hidden border-0 p-0"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={() => handleClose()}
      >
        {/* Header — gradient like prototype */}
        <div className="shrink-0 bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {headerIcon ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 [&_svg]:size-6 [&_svg]:text-white">
                  {headerIcon}
                </div>
              ) : null}
              <div>
                <h2 className="text-2xl font-bold">Partner Onboarding</h2>
                <p className="text-sm text-white/90">
                  Let&apos;s get you set up to succeed
                </p>
              </div>
            </div>
            <DialogClose className="rounded-sm p-1 text-white opacity-80 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50">
              <span aria-hidden className="text-2xl leading-none">
                ×
              </span>
              <span className="sr-only">Close</span>
            </DialogClose>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-white/90">
              <span>
                Step {step + 1} of 6: {STEP_TITLES[step]}
              </span>
              {step === 2 && <span>{progressPercent}% Complete</span>}
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="max-h-[calc(90vh-220px)] flex-1">
          <div className="p-6">
            {step === 0 && (
              <PartnerTypeStep
                partnerTypes={partnerTypes}
                partnerType={partnerType}
                setPartnerType={setPartnerType}
                onWatchGuide={onWatchGuide}
              />
            )}
            {step === 1 && selectedType && (
              <BasicInfoStep
                partnerData={partnerData}
                setPartnerData={setPartnerData}
                selectedType={selectedType}
                aiTip={(partnerType && aiTips[partnerType]?.basicInfo) || aiTip}
                tipIcon={tipIcon}
                validationErrors={validationErrors}
                validateField={validateField}
                getPartnerFields={getPartnerFields}
                partnerType={partnerType}
              />
            )}
            {step === 2 && (
              <DocumentStep
                partnerType={partnerType}
                selectedType={selectedType}
                documentsVerified={documentsVerified}
                setDocumentsVerified={setDocumentsVerified}
                renderDocumentStep={renderDocumentStep}
              />
            )}
            {step === 3 && (
              <EmailVerificationStep
                partnerData={partnerData}
                emailVerified={emailVerified}
                verificationSent={verificationSent}
                onVerify={handleEmailVerification}
              />
            )}
            {step === 4 && (
              <ChecklistStep
                checklist={checklist}
                toggleChecklistItem={toggleChecklistItem}
                aiTip={aiTip}
                canProceedFromChecklist={canProceedFromChecklist}
              />
            )}
            {step === 5 && selectedType && (
              <CompleteStep
                partnerData={partnerData}
                selectedType={selectedType}
                onWatchGuide={onWatchGuide}
              />
            )}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="border-border bg-muted/50 shrink-0 border-t p-6">
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              Back
            </Button>
            <Button
              variant="partner"
              onClick={handleNext}
              disabled={!canContinue}
            >
              {step === 5 ? "Complete Setup" : "Continue"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// --- Step components (internal) ---

function PartnerTypeStep({
  partnerTypes,
  partnerType,
  setPartnerType,
  onWatchGuide,
}: {
  partnerTypes: PartnerOnboardingType[];
  partnerType: string;
  setPartnerType: (id: string) => void;
  onWatchGuide?: () => void;
}) {
  return (
    <div>
      <h3 className="text-foreground mb-2 text-center text-2xl font-bold">
        Choose Your Partner Type
      </h3>
      <p className="text-muted-foreground mb-8 text-center">
        Select the partnership model that best fits your business
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {partnerTypes.map((type) => (
          <button
            key={type.id}
            type="button"
            onClick={() => setPartnerType(type.id)}
            className={cn(
              "rounded-xl border-2 p-6 text-left transition-all",
              partnerType === type.id
                ? "border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 ring-4 ring-indigo-100 dark:from-indigo-950/30 dark:to-purple-950/30 dark:ring-indigo-900/50"
                : "border-border bg-card hover:border-indigo-300",
            )}
          >
            <div
              className={cn(
                "mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br [&_svg]:size-6 [&_svg]:text-white",
                type.color,
              )}
            >
              {type.icon}
            </div>
            <h4 className="text-foreground mb-2 font-bold">{type.label}</h4>
            <p className="text-muted-foreground mb-3 text-sm">
              {type.description}
            </p>
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {type.checklist.filter((i) => i.required).length} required steps
            </p>
          </button>
        ))}
      </div>
      {partnerType && onWatchGuide && (
        <div className="border-border mt-6 border-t pt-6">
          <Button
            variant="outline"
            className="w-full"
            type="button"
            onClick={onWatchGuide}
          >
            Watch Interactive Guide
          </Button>
        </div>
      )}
    </div>
  );
}

function BasicInfoStep({
  partnerData,
  setPartnerData,
  selectedType,
  aiTip,
  tipIcon,
  validationErrors,
  validateField,
  getPartnerFields,
  partnerType,
}: {
  partnerData: PartnerOnboardingData;
  setPartnerData: React.Dispatch<React.SetStateAction<PartnerOnboardingData>>;
  selectedType: PartnerOnboardingType;
  aiTip: string;
  tipIcon?: React.ReactNode;
  validationErrors: Record<string, string>;
  validateField: (field: string, value: string) => boolean;
  getPartnerFields: () => string[];
  partnerType: string;
}) {
  const fields = getPartnerFields();
  const update = (key: keyof PartnerOnboardingData, value: string) =>
    setPartnerData((prev) => ({ ...prev, [key]: value }));

  return (
    <div>
      <div className="mb-6 flex justify-center">
        <div
          className={cn(
            "flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br [&_svg]:size-8 [&_svg]:text-white",
            selectedType.color,
          )}
        >
          {selectedType.icon}
        </div>
      </div>
      <h3 className="text-foreground mb-2 text-center text-2xl font-bold">
        {selectedType.label}
      </h3>
      <p className="text-muted-foreground mb-6 text-center">
        Tell us about your business
      </p>
      {aiTip && (
        <div className="mb-6 rounded-xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-4 dark:border-indigo-800 dark:from-indigo-950/20 dark:to-purple-950/20">
          <div className="flex items-start gap-3">
            {tipIcon ? (
              <span className="mt-0.5 shrink-0 [&_svg]:size-5 [&_svg]:text-indigo-600 dark:[&_svg]:text-indigo-400">
                {tipIcon}
              </span>
            ) : null}
            <div className="min-w-0">
              <p className="text-foreground mb-1 text-sm font-semibold">Tip</p>
              <p className="text-muted-foreground text-sm">{aiTip}</p>
            </div>
          </div>
        </div>
      )}
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <LabeledInput
            id="ob-businessName"
            label="Business Name *"
            placeholder="Your Company LLC"
            value={partnerData.businessName}
            onChange={(e) => {
              update("businessName", e.target.value);
              validateField("businessName", e.target.value);
            }}
            onBlur={() =>
              validateField("businessName", partnerData.businessName)
            }
            error={validationErrors.businessName}
          />
          <LabeledInput
            id="ob-contactName"
            label="Contact Name *"
            placeholder="John Smith"
            value={partnerData.contactName}
            onChange={(e) => {
              update("contactName", e.target.value);
              validateField("contactName", e.target.value);
            }}
            onBlur={() => validateField("contactName", partnerData.contactName)}
            error={validationErrors.contactName}
          />
        </div>
        <LabeledInput
          id="ob-email"
          label="Email Address *"
          type="email"
          placeholder="john@company.com"
          value={partnerData.email}
          onChange={(e) => {
            update("email", e.target.value);
            validateField("email", e.target.value);
          }}
          onBlur={() => validateField("email", partnerData.email)}
          error={validationErrors.email}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <LabeledInput
            id="ob-phone"
            label="Phone Number"
            type="tel"
            placeholder="(555) 123-4567"
            value={partnerData.phone ?? ""}
            onChange={(e) => {
              update("phone", e.target.value);
              if (partnerData.phone) validateField("phone", e.target.value);
            }}
            onBlur={() =>
              partnerData.phone && validateField("phone", partnerData.phone)
            }
            error={validationErrors.phone}
          />
          {(partnerType === "broker" || partnerType === "advisor") && (
            <LabeledInput
              id="ob-license"
              label="License Number"
              placeholder="License number"
              value={partnerData.license ?? ""}
              onChange={(e) => update("license", e.target.value)}
            />
          )}
        </div>
        {partnerType === "broker" && (
          <LabeledInput
            id="ob-ein"
            label="EIN (Employer ID Number)"
            placeholder="12-3456789"
            value={partnerData.ein ?? ""}
            onChange={(e) => {
              update("ein", e.target.value);
              if (partnerData.ein) validateField("ein", e.target.value);
            }}
            onBlur={() =>
              partnerData.ein && validateField("ein", partnerData.ein)
            }
            error={validationErrors.ein}
          />
        )}
        <LabeledInput
          id="ob-address"
          label="Business Address"
          placeholder="123 Main St"
          value={partnerData.address ?? ""}
          onChange={(e) => update("address", e.target.value)}
        />
        <div className="grid gap-4 md:grid-cols-3">
          <LabeledInput
            id="ob-city"
            label="City"
            placeholder="Los Angeles"
            value={partnerData.city ?? ""}
            onChange={(e) => update("city", e.target.value)}
          />
          <LabeledInput
            id="ob-state"
            label="State"
            placeholder="CA"
            value={partnerData.state ?? ""}
            onChange={(e) => update("state", e.target.value)}
          />
          <LabeledInput
            id="ob-zip"
            label="ZIP Code"
            placeholder="90001"
            value={partnerData.zip ?? ""}
            onChange={(e) => update("zip", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

const DOCUMENT_REQUIREMENTS: Record<
  string,
  { id: string; label: string; required: boolean; formats: string[] }[]
> = {
  broker: [
    {
      id: "license",
      label: "Broker License",
      required: true,
      formats: ["pdf", "jpg", "png"],
    },
    {
      id: "id",
      label: "Government ID",
      required: true,
      formats: ["pdf", "jpg", "png"],
    },
  ],
  referral: [
    {
      id: "id",
      label: "Government ID",
      required: true,
      formats: ["pdf", "jpg", "png"],
    },
  ],
  advisor: [
    {
      id: "credentials",
      label: "Professional Credentials (CFP/CPA)",
      required: true,
      formats: ["pdf"],
    },
    {
      id: "id",
      label: "Government ID",
      required: true,
      formats: ["pdf", "jpg", "png"],
    },
  ],
};

function DocumentStep({
  partnerType,
  documentsVerified,
  setDocumentsVerified,
  renderDocumentStep,
}: {
  partnerType: string;
  selectedType: PartnerOnboardingType | undefined;
  documentsVerified: boolean;
  setDocumentsVerified: (v: boolean) => void;
  renderDocumentStep?: PartnerOnboardingProps["renderDocumentStep"];
}) {
  if (renderDocumentStep) {
    return (
      <div>
        {renderDocumentStep({
          partnerType,
          onComplete: () => setDocumentsVerified(true),
          documentsVerified,
        })}
      </div>
    );
  }

  const docReqs = DOCUMENT_REQUIREMENTS[partnerType] ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-foreground mb-2 text-xl font-bold">
          Document Verification
        </h3>
        <p className="text-muted-foreground">
          Upload and verify required documents to activate your account
        </p>
      </div>

      <div className="space-y-4">
        {docReqs.map((doc) => (
          <Card key={doc.id} className="border-border border-2 transition-all">
            <CardContent className="p-4">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex flex-1 items-start gap-3">
                  <span
                    className="border-border bg-muted/50 text-muted-foreground flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 text-lg"
                    aria-hidden
                  >
                    📄
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <p className="text-foreground font-semibold">
                        {doc.label}
                      </p>
                      {doc.required && (
                        <Badge className="rounded-full border-0 bg-red-100 text-xs font-bold text-red-700 dark:bg-red-900/30 dark:text-red-300">
                          Required
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-xs">
                      Formats:{" "}
                      {doc.formats.map((f) => f.toUpperCase()).join(", ")}
                    </p>
                  </div>
                </div>
              </div>
              <label className="border-border bg-muted/30 hover:border-primary/40 hover:bg-muted/50 focus-within:ring-primary/20 flex cursor-pointer flex-col rounded-lg border-2 border-dashed p-4 text-center transition-colors focus-within:ring-2">
                <input
                  type="file"
                  accept={doc.formats.map((f) => `.${f}`).join(",")}
                  className="sr-only"
                  aria-label={`Upload ${doc.label}`}
                  onChange={() => {}}
                />
                <span className="text-muted-foreground pointer-events-none text-sm">
                  Click to upload or drag and drop
                </span>
              </label>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col items-center gap-2 pt-2">
        <Button
          variant="outline"
          type="button"
          onClick={() => setDocumentsVerified(true)}
        >
          {documentsVerified
            ? "Documents verified"
            : "Mark documents as verified"}
        </Button>
        {documentsVerified && (
          <p className="text-sm font-semibold text-emerald-600">
            All documents verified
          </p>
        )}
      </div>
    </div>
  );
}

function EmailVerificationStep({
  partnerData,
  emailVerified,
  verificationSent,
  onVerify,
}: {
  partnerData: PartnerOnboardingData;
  emailVerified: boolean;
  verificationSent: boolean;
  onVerify: () => void;
}) {
  return (
    <div className="mx-auto max-w-md py-4 text-center">
      <div
        className={cn(
          "mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl",
          emailVerified
            ? "bg-emerald-100 dark:bg-emerald-900/30"
            : "bg-indigo-100 dark:bg-indigo-900/30",
        )}
      >
        <span
          className={cn(
            "text-3xl",
            emailVerified ? "text-emerald-600" : "text-indigo-600",
          )}
        >
          {emailVerified ? "✓" : "✉"}
        </span>
      </div>
      <h3 className="text-foreground mb-2 text-2xl font-bold">
        Verify Your Email
      </h3>
      <p className="text-muted-foreground mb-6">
        We&apos;ve sent a verification link to{" "}
        <span className="text-foreground font-semibold">
          {partnerData.email || "your email"}
        </span>
      </p>
      {!emailVerified && (
        <div className="space-y-4 text-left">
          <Card className="border-2 border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/30">
            <CardContent className="p-4">
              <p className="text-sm text-indigo-900 dark:text-indigo-200">
                Check your inbox (and spam) for the verification link.
              </p>
            </CardContent>
          </Card>
          <Button
            variant="partner"
            className="w-full"
            onClick={onVerify}
            disabled={verificationSent}
          >
            {verificationSent ? "Verifying..." : "Send Verification Link"}
          </Button>
        </div>
      )}
      {emailVerified && (
        <Card className="border-2 border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30">
          <CardContent className="p-4">
            <p className="font-semibold text-emerald-800 dark:text-emerald-200">
              ✓ Email verified successfully!
            </p>
            <p className="text-muted-foreground mt-1 text-sm">
              You can now proceed to complete your setup.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ChecklistStep({
  checklist,
  toggleChecklistItem,
  aiTip,
  canProceedFromChecklist,
}: {
  checklist: PartnerOnboardingChecklistItem[];
  toggleChecklistItem: (id: string) => void;
  aiTip: string;
  canProceedFromChecklist: () => boolean;
}) {
  const requiredCount = checklist.filter(
    (i) => i.required && i.completed,
  ).length;
  const totalRequired = checklist.filter((i) => i.required).length;
  const optionalTotal = checklist.filter((i) => !i.required).length;
  const optionalCount = checklist.filter(
    (i) => !i.required && i.completed,
  ).length;

  return (
    <div>
      <h3 className="text-foreground mb-2 text-center text-2xl font-bold">
        Complete Your Setup
      </h3>
      <p className="text-muted-foreground mb-6 text-center">
        Complete all required items to activate your partner account
      </p>
      {aiTip && (
        <div className="mb-6 rounded-xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-4 dark:border-indigo-800 dark:from-indigo-950/20 dark:to-purple-950/20">
          <p className="text-foreground mb-1 text-sm font-semibold">AI Tip</p>
          <p className="text-muted-foreground text-sm">{aiTip}</p>
        </div>
      )}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <Card className="border-2 border-indigo-200 dark:border-indigo-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Required Tasks</p>
                <p className="text-foreground text-2xl font-bold">
                  {requiredCount}/{totalRequired}
                </p>
              </div>
              <span
                className={cn(
                  "text-2xl",
                  canProceedFromChecklist()
                    ? "text-emerald-600"
                    : "text-muted-foreground",
                )}
              >
                {canProceedFromChecklist() ? "✓" : "○"}
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-purple-200 dark:border-purple-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Optional Tasks</p>
                <p className="text-foreground text-2xl font-bold">
                  {optionalCount}/{optionalTotal || 1}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-3">
        {checklist.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => toggleChecklistItem(item.id)}
            className={cn(
              "w-full rounded-xl border-2 p-4 text-left transition-all",
              item.completed
                ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/20"
                : "bg-card border-border hover:border-indigo-300 dark:hover:border-indigo-700",
            )}
          >
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  "mt-0.5 shrink-0 text-xl",
                  item.completed ? "text-emerald-600" : "text-muted-foreground",
                )}
              >
                {item.completed ? "✓" : "○"}
              </span>
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className={cn(
                      "font-semibold",
                      item.completed
                        ? "text-emerald-900 dark:text-emerald-100"
                        : "text-foreground",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.required && !item.completed && (
                    <Badge className="rounded-full border-0 bg-red-100 text-xs text-red-700 dark:bg-red-900/30 dark:text-red-300">
                      Required
                    </Badge>
                  )}
                </div>
                {item.completed && (
                  <p className="text-sm text-emerald-700 dark:text-emerald-400">
                    ✓ Completed
                  </p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
      {!canProceedFromChecklist() && (
        <div className="mt-6 rounded-xl border-2 border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/20">
          <p className="mb-1 text-sm font-semibold text-amber-900 dark:text-amber-100">
            Almost there!
          </p>
          <p className="text-sm text-amber-800 dark:text-amber-200">
            Complete all required tasks to activate your partner account and
            start earning.
          </p>
        </div>
      )}
    </div>
  );
}

function CompleteStep({
  partnerData,
  selectedType,
  onWatchGuide,
}: {
  partnerData: PartnerOnboardingData;
  selectedType: PartnerOnboardingType;
  onWatchGuide?: () => void;
}) {
  return (
    <div className="py-4 text-center">
      <div
        className={cn(
          "mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br [&_svg]:size-12 [&_svg]:text-white",
          selectedType.color,
        )}
      >
        {selectedType.icon}
      </div>
      <h3 className="text-foreground mb-3 text-3xl font-bold">
        Welcome Aboard! 🎉
      </h3>
      <p className="text-muted-foreground mb-8 text-lg">
        Your partner account is now active,{" "}
        {partnerData.contactName || "Partner"}!
      </p>
      <div className="mx-auto mb-8 max-w-2xl space-y-4 text-left">
        <Card className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 dark:border-indigo-800 dark:from-indigo-950/20 dark:to-purple-950/20">
          <CardContent className="p-6">
            <h4 className="text-foreground mb-4 font-bold">
              What&apos;s Next?
            </h4>
            <div className="space-y-3">
              {[
                {
                  title: "Watch the Interactive Guide",
                  desc: "Learn about key features and best practices to get started",
                },
                {
                  title: "Explore the Dashboard",
                  desc: "Familiarize yourself with your pipeline and tools",
                },
                {
                  title: "Start Your First Application",
                  desc: 'Click "New Application" to submit your first loan',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">
                      {item.title}
                    </p>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 border-emerald-200 dark:border-emerald-800">
          <CardContent className="p-6">
            <p className="text-foreground mb-2 font-semibold">Need Help?</p>
            <p className="text-muted-foreground text-sm">
              Your dedicated partner success manager will reach out within 24
              hours. You can also access live chat support anytime from your
              dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
      {onWatchGuide && (
        <Button variant="outline" type="button" onClick={onWatchGuide}>
          Replay Guide
        </Button>
      )}
    </div>
  );
}
