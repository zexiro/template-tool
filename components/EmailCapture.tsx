"use client";

import { useState } from "react";
import { site } from "@/lib/site.config";
import { track } from "@/lib/analytics";

/**
 * Email capture. Posts to the platform's double-opt-in endpoint:
 *
 *   NEXT_PUBLIC_EMAIL_CAPTURE_URL   preferred
 *   NEXT_PUBLIC_FEEDBACK_URL        fallback, same shape, injected today
 *
 * Contract: POST JSON `{ email, source }` and treat any 2xx as accepted. The
 * endpoint records a PENDING subscriber and sends the confirmation email, so
 * the success copy must promise a confirmation click, never a subscription.
 *
 * With neither variable set the form warns in the console and shows the success
 * state without sending anything, so a fresh clone is demoable and never posts
 * an address into the void.
 */
const captureUrl = process.env.NEXT_PUBLIC_EMAIL_CAPTURE_URL || process.env.NEXT_PUBLIC_FEEDBACK_URL;

type State = "idle" | "sending" | "done" | "error";

export default function EmailCapture({ tone = "light" }: { tone?: "light" | "onBrand" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const copy = site.emailCapture;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");

    if (!captureUrl) {
      console.warn("[email-capture] NEXT_PUBLIC_EMAIL_CAPTURE_URL is not set, so nothing was sent.");
      setState("done");
      return;
    }

    try {
      const res = await fetch(captureUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source: copy.source }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("signup", { source: copy.source });
      setState("done");
      setEmail("");
    } catch (err) {
      console.warn("[email-capture] submission failed", err);
      setState("error");
    }
  }

  const onBrand = tone === "onBrand";

  if (state === "done") {
    return <p className={`text-sm ${onBrand ? "text-white/90" : "text-[var(--color-muted)]"}`}>{copy.success}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="email-capture">
        Email address
      </label>
      <input
        id="email-capture"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={copy.placeholder}
        className={`w-full rounded-full px-5 py-3 text-sm text-[var(--color-ink)] outline-none ${
          onBrand
            ? "border-0 ring-2 ring-transparent focus:ring-white/60"
            : "border border-[var(--color-line)] bg-white focus:border-brand"
        }`}
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className={`shrink-0 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-60 ${
          onBrand ? "bg-white text-brand hover:bg-white/90" : "bg-brand text-white hover:opacity-90"
        }`}
      >
        {state === "sending" ? "Sending" : copy.button}
      </button>
      {state === "error" && (
        <p className={`text-sm ${onBrand ? "text-white/90" : "text-[var(--color-muted)]"}`}>{copy.error}</p>
      )}
    </form>
  );
}
