# Partner Onboarding modal and Document Verification step (design system)

## Summary

Reusable Partner Onboarding flow is added to the design system (`@origen-kit/patterns`): a 6-step modal (Choose Partner Type → Basic Information → Verify Documents → Verify Email → Complete Setup → Welcome). Step 3 “Verify Documents” matches the original UI with document cards per partner type, Required badges, format hints, and clickable upload zones that open the file picker. The form step uses `LabeledInput`; the modal body uses `ScrollArea`. Partner Management story and its playground both render the same onboarding modal (no placeholder). Reuse analysis is documented for future UI consolidation.

## Done

- **PartnerOnboarding component** (`packages/patterns/src/partner/partner-onboarding.tsx`): 6-step dialog with gradient header, step progress, and footer Back/Continue. State: step, partnerType, partnerData, checklist, emailVerified, verificationSent, documentsVerified, validationErrors, aiTip. Props: open, onOpenChange, onComplete, partnerTypes, aiTips, headerIcon, tipIcon, renderDocumentStep, onWatchGuide.
- **Step 1 – Partner type:** Three selectable cards (broker / referral / advisor) with icon, label, description, “X required steps”; optional “Watch Interactive Guide” button.
- **Step 2 – Basic Information:** Form built with `LabeledInput` (label, value, error, placeholder). Fields: Business Name, Contact Name, Email, Phone; conditional License, EIN for broker/advisor; Address, City, State, ZIP. Tip block with optional `tipIcon` and `aiTips[partnerType].basicInfo`.
- **Step 3 – Verify Documents:** Title “Document Verification”, subtitle “Upload and verify required documents…”. Document requirements by type (broker: Broker License + Government ID; referral: Government ID; advisor: Professional Credentials (CFP/CPA) + Government ID). Each requirement: card with placeholder icon, label, Required badge, “Formats: …”, and a label-wrapped file input so the dashed “Click to upload or drag and drop” area opens the file picker. Bottom button “Mark documents as verified” (no real upload).
- **Steps 4–6:** Email verification (send link / verified state), checklist (toggle items, Required/Optional summary, “Almost there!”), completion (“Welcome Aboard!”, What’s Next, Need Help, Replay Guide).
- **Exports:** `PartnerOnboarding`, `DEFAULT_PARTNER_TYPES_CONFIG`, and types (`PartnerOnboardingProps`, `PartnerOnboardingType`, `PartnerOnboardingData`, `PartnerOnboardingChecklistItem`, `PartnerOnboardingCompletePayload`) from `@origen-kit/patterns`.
- **Partner Management story:** “Add New Partner” opens `PartnerOnboarding` with `partnerTypesForOnboarding` (from `DEFAULT_PARTNER_TYPES_CONFIG` + icons), `onboardingAiTips` (including `basicInfo` per type), `headerIcon`, `tipIcon`. Playground uses the same component (no stub dialog).
- **Reuse:** BasicInfoStep uses `LabeledInput` from patterns; modal content wrapped in `ScrollArea` from UI. Unused `Input`/`Label` imports removed from onboarding.
- **Docs:** `docs/PARTNER_COMPONENTS_REUSE_ANALYSIS.md` added with reuse notes and follow-up ideas (Alert, Progress, Form).

## Affected

- `packages/patterns/src/partner/partner-onboarding.tsx`
- `packages/patterns/src/index.ts`
- `apps/docs/src/stories/examples/partner-management.stories.tsx`
- `docs/PARTNER_COMPONENTS_REUSE_ANALYSIS.md`
- `docs/PR_PARTNER_ONBOARDING.md`

## Screenshots / Video

Attach supporting media if applicable (e.g. Partner Onboarding steps 1–3: type selection, Basic Info with Tip, Document Verification with upload areas).

## Addresses issue(s)

- Ticket: [](url)
