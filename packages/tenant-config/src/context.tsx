import React, { createContext, useContext, useState } from "react";
import { getStoredTenantId, setStoredTenantId, type TenantId } from "./demo-config";

type TenantContextValue = { tenantId: TenantId; setTenantId: (id: TenantId) => void };
export const TenantContext = createContext<TenantContextValue | null>(null);

export function useTenant() {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error("useTenant must be used inside TenantContext.Provider");
  return ctx;
}

export function useTenantState() {
  const [tenantId, setTenantIdState] = useState<TenantId>(() => getStoredTenantId() ?? "tenant1");
  const setTenantId = (id: TenantId) => {
    setTenantIdState(id);
    setStoredTenantId(id);
  };
  return { tenantId, setTenantId };
}
