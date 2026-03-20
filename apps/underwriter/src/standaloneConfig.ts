import type { UnderwriterAppConfig } from "@platform-demo/shell-config";

/** Default config for standalone dev only. In shell, config is injected by shell. */
export const defaultUnderwriterConfig: UnderwriterAppConfig = {
  tenantId: "tenant1",
  tenantName: "Demo Bank (standalone)",
  theme: "bank",
  routes: [
    { path: "/underwriter", label: "Queue" },
    { path: "/underwriter/cases", label: "Cases" },
    { path: "/underwriter/reports", label: "Reports" },
  ],
};
