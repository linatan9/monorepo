import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { AppManifest, AccessManifest } from "@platform-demo/shell-config";

const BASE_CONFIG_URL = "/base-config.json";

export type ManifestKey = "tenant1" | "tenant2" | "borrower-only";

interface PlatformContextValue {
  baseConfig: AppManifest | null;
  accessManifest: AccessManifest | null;
  loadBaseConfig: () => Promise<void>;
  loadManifest: (key: ManifestKey) => Promise<AccessManifest>;
  clearManifest: () => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [baseConfig, setBaseConfig] = useState<AppManifest | null>(null);
  const [accessManifest, setAccessManifest] = useState<AccessManifest | null>(null);

  const loadBaseConfig = useCallback(async () => {
    const res = await fetch(BASE_CONFIG_URL);
    if (!res.ok) throw new Error("Failed to load base config");
    const data: AppManifest = await res.json();
    setBaseConfig(data);
  }, []);

  const loadManifest = useCallback(async (key: ManifestKey): Promise<AccessManifest> => {
    const res = await fetch(`/manifests/manifest-${key}.json`);
    if (!res.ok) throw new Error(`Failed to load manifest: ${key}`);
    const data: AccessManifest = await res.json();
    setAccessManifest(data);
    return data;
  }, []);

  const clearManifest = useCallback(() => setAccessManifest(null), []);

  useEffect(() => {
    loadBaseConfig();
  }, [loadBaseConfig]);

  return (
    <PlatformContext.Provider
      value={{
        baseConfig,
        accessManifest,
        loadBaseConfig,
        loadManifest,
        clearManifest,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error("usePlatform must be used within PlatformProvider");
  return ctx;
}
