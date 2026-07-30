"use client";

import { useMemo, useState } from "react";
import { site } from "@/lib/site.config";
import { track } from "@/lib/analytics";

/**
 * STUB: the tool itself.
 *
 * This is the one component the site exists for, and it is deliberately the
 * simplest thing that works: a client-side text box that counts words,
 * characters and reading time. Replace the logic with the real tool and keep
 * the shape around it.
 *
 * What to keep when you replace it:
 *   - It stays client-side unless the real tool genuinely needs a server. The
 *     copy promises nothing is uploaded, so do not quietly start uploading.
 *   - It fires an `activation` PostHog event the first time someone actually
 *     uses it. That is the whole funnel for a tool site.
 *   - It works with no input: an empty state, never a crash or a blank pane.
 */
export default function ToolPane() {
  const [text, setText] = useState("");
  const [fired, setFired] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const characters = text.length;
    const minutes = words / site.tool.wordsPerMinute;
    const readingTime =
      words === 0 ? "0 min" : minutes < 1 ? "under a minute" : `${Math.round(minutes)} min`;
    return [
      { label: "Words", value: words.toLocaleString() },
      { label: "Characters", value: characters.toLocaleString() },
      { label: "Reading time", value: readingTime },
    ];
  }, [text]);

  function onChange(value: string) {
    setText(value);
    if (!fired && value.trim().length > 0) {
      setFired(true);
      track("activation", { tool: "counter" });
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-4">
        <div>
          <p className="font-semibold">{site.tool.title}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">{site.tool.hint}</p>
        </div>
        <button
          type="button"
          onClick={() => setText("")}
          className="rounded-full border border-[var(--color-line)] bg-white px-4 py-2 text-xs font-medium transition hover:bg-black/[0.03]"
        >
          {site.tool.resetLabel}
        </button>
      </div>

      <div className="p-5">
        <label className="sr-only" htmlFor="tool-input">
          {site.tool.title}
        </label>
        <textarea
          id="tool-input"
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder={site.tool.placeholder}
          rows={10}
          className="w-full resize-y rounded-xl border border-[var(--color-line)] p-4 text-sm leading-relaxed outline-none focus:border-brand"
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-[var(--color-surface)] p-4">
              <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{stat.value}</p>
            </div>
          ))}
        </div>

        {text.trim().length === 0 && (
          <p className="mt-4 text-xs text-[var(--color-muted)]">{site.tool.emptyState}</p>
        )}
      </div>
    </div>
  );
}
