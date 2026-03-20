import type { BorrowerAppConfig } from "@platform-demo/shell-config";

/** Default config for standalone dev only. In shell, config is injected by shell. */
export const defaultBorrowerConfig: BorrowerAppConfig = {
  tenantId: "tenant1",
  tenantName: "Demo Bank (standalone)",
  theme: "bank",
  routes: [
    { path: "/borrower", label: "Dashboard" },
    { path: "/borrower/apply", label: "New application" },
    { path: "/borrower/loans", label: "My loans" },
  ],
  statusFlow: [
    { id: "draft", label: "Draft", description: "Application not yet submitted" },
    { id: "submitted", label: "Submitted", description: "Sent to underwriter" },
    { id: "under_review", label: "Under review", description: "Being evaluated" },
    { id: "decision", label: "Decision", description: "Approved or declined" },
  ],
};
