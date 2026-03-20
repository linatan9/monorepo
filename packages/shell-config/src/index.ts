/** App manifest entry - one micro-frontend */
export interface ManifestApp {
  id: string;
  name: string;
  routePrefix: string;
  remoteEntryUrl?: string;
}

/** Full manifest returned by backend or static config (base list of all apps) */
export interface AppManifest {
  apps: ManifestApp[];
}

/** Access manifest — returned "after login" (API or JSON); defines allowed apps and tenant */
export interface AccessManifest {
  tenantId: string;
  tenantName: string;
  theme: "default" | "bank" | "credit-union";
  allowedAppIds: string[];
  defaultAppId?: string;
}

/** Platform context passed from shell to remotes at mount */
export interface MountContext {
  user: { id: string; name: string };
  tenant: { id: string; name: string; theme?: string };
  theme?: string;
  basePath: string;
}

/** Remote mount contract: mount(container, context) */
export type MountFn = (container: HTMLElement, context: MountContext) => void | (() => void);

/** Navigation API provided by shell to remotes */
export interface ShellNavigation {
  navigate: (path: string) => void;
}

/** Config passed from shell to Borrower app at mount (shell owns config, apps don't) */
export interface BorrowerAppConfig {
  tenantId: string;
  tenantName: string;
  theme: string;
  routes: { path: string; label: string }[];
  statusFlow: { id: string; label: string; description?: string }[];
}

/** Config passed from shell to Underwriter app at mount */
export interface UnderwriterAppConfig {
  tenantId: string;
  tenantName: string;
  theme: string;
  routes: { path: string; label: string }[];
}

export const CONTRACT_VERSION = "1.0.0";
