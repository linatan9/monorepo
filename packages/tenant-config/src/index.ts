/** Tenant configuration - branding, products, workflow */
export interface TenantConfig {
  id: string;
  name: string;
  theme: "default" | "bank" | "credit-union";
  products: { id: string; name: string }[];
  workflowId?: string;
}

/** Load tenant config (in real app: fetch from API) */
export async function loadTenantConfig(tenantId: string): Promise<TenantConfig> {
  const configs: Record<string, TenantConfig> = {
    tenant1: {
      id: "tenant1",
      name: "Demo Bank",
      theme: "bank",
      products: [
        { id: "p1", name: "Small Business Loan" },
        { id: "p2", name: "Personal Loan" },
      ],
      workflowId: "standard",
    },
    tenant2: {
      id: "tenant2",
      name: "Credit Union One",
      theme: "credit-union",
      products: [{ id: "p1", name: "Member Loan" }],
      workflowId: "minimal",
    },
  };
  await new Promise((r) => setTimeout(r, 100));
  return configs[tenantId] ?? configs.tenant1;
}

export * from "./demo-config";
export * from "./context";
