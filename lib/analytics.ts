import posthog from "posthog-js";

/**
 * Shared PostHog wiring. The platform injects these at deploy time:
 *
 *   NEXT_PUBLIC_POSTHOG_KEY         project ingestion key (client-safe by design)
 *   NEXT_PUBLIC_POSTHOG_HOST        ingestion host, defaults to app.posthog.com
 *   NEXT_PUBLIC_POSTHOG_COMPANY_ID  which company this site belongs to
 *
 * With no key every export below is a silent no-op, so local dev and CI never
 * send events and never crash. company_id is registered as a super property
 * immediately after init: the analytics project is shared across companies and
 * that tag is what keeps their data apart. Do not remove it.
 *
 * Never pass raw PII (emails, tokens) as event properties.
 */
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com";
const companyId = process.env.NEXT_PUBLIC_POSTHOG_COMPANY_ID;

let started = false;

export function initAnalytics() {
  if (!key || started || typeof window === "undefined") return;
  started = true;
  posthog.init(key, {
    api_host: host,
    autocapture: false,
    disable_session_recording: true,
    person_profiles: "identified_only",
  });
  if (companyId) posthog.register({ company_id: companyId });
}

/** Fire a product event. No-op when PostHog is not configured. */
export function track(event: string, props?: Record<string, unknown>) {
  if (!key || !started) return;
  posthog.capture(event, props);
}
