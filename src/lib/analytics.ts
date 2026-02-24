/**
 * Optional no-PII analytics stub.
 * Only active when ANALYTICS_ENABLED=true and an endpoint is configured.
 * Never sends personal information.
 */

export function trackEvent(event: string, data?: Record<string, string | number>): void {
  // Analytics is disabled by default — this is a stub.
  // To enable, set ANALYTICS_ENABLED=true and ANALYTICS_ENDPOINT in env vars.
  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, data);
  }
}
