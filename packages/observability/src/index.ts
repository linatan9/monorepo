export interface ErrorReport {
  message: string;
  appId?: string;
  route?: string;
}

/** Report error to platform (in real app: send to New Relic / Sentry) */
export function reportError(report: ErrorReport): void {
  console.error("[Platform Error]", report);
}
