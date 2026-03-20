/** Demo config - in real app from API */

export const TENANT_OPTIONS = [
  { id: "tenant1", name: "Demo Bank", theme: "bank" as const },
  { id: "tenant2", name: "Credit Union One", theme: "credit-union" as const },
] as const;

export type TenantId = (typeof TENANT_OPTIONS)[number]["id"];
export type ThemeId = (typeof TENANT_OPTIONS)[number]["theme"];

export interface TenantRoute {
  path: string;
  label: string;
}

export interface ApplicationStatusStep {
  id: string;
  label: string;
  description?: string;
}

export const APPLICATION_STATUS_FLOW: Record<TenantId, ApplicationStatusStep[]> = {
  tenant1: [
    { id: "draft", label: "Draft", description: "Application not yet submitted" },
    { id: "submitted", label: "Submitted", description: "Sent to underwriter" },
    { id: "under_review", label: "Under review", description: "Being evaluated" },
    { id: "decision", label: "Decision", description: "Approved or declined" },
  ],
  tenant2: [
    { id: "received", label: "Received", description: "Application received" },
    { id: "documents_requested", label: "Documents requested", description: "Additional documents needed" },
    { id: "documents_received", label: "Documents received", description: "All documents in" },
    { id: "verification", label: "Verification", description: "Identity and income verification" },
    { id: "underwriting", label: "Underwriting", description: "Risk assessment" },
    { id: "final_decision", label: "Final decision", description: "Funded or denied" },
  ],
};

export const TENANT_BORROWER_ROUTES: Record<TenantId, TenantRoute[]> = {
  tenant1: [
    { path: "/borrower", label: "Dashboard" },
    { path: "/borrower/apply", label: "New application" },
    { path: "/borrower/loans", label: "My loans" },
  ],
  tenant2: [
    { path: "/borrower", label: "Dashboard" },
    { path: "/borrower/start", label: "Start application" },
    { path: "/borrower/products", label: "Products" },
  ],
};

export const TENANT_UNDERWRITER_ROUTES: Record<TenantId, TenantRoute[]> = {
  tenant1: [
    { path: "/underwriter", label: "Queue" },
    { path: "/underwriter/cases", label: "Cases" },
    { path: "/underwriter/reports", label: "Reports" },
  ],
  tenant2: [
    { path: "/underwriter", label: "Queue" },
    { path: "/underwriter/assignments", label: "Assignments" },
  ],
};

const STORAGE_KEY = "platform-demo-tenant";

export function getStoredTenantId(): TenantId | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "tenant1" || v === "tenant2") return v;
  } catch {}
  return null;
}

export function setStoredTenantId(id: TenantId): void {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {}
}
