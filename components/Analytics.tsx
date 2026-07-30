"use client";

import { useEffect } from "react";
import { initAnalytics } from "@/lib/analytics";

/**
 * Mounts PostHog once, client-side. Rendered from app/layout.tsx so every route
 * is instrumented. Safe to leave in place with no key configured.
 */
export default function Analytics() {
  useEffect(() => {
    initAnalytics();
  }, []);
  return null;
}
