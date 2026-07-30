"use client";

import { track } from "@/lib/analytics";

/**
 * The single call to action on the site. The destination is env-driven:
 *
 *   NEXT_PUBLIC_CHECKOUT_URL   hosted checkout / payment link, injected at deploy
 *
 * When it is unset the button still renders and still looks right, it just
 * warns in the console instead of navigating. That keeps a fresh clone honest:
 * no dead link to a fake URL, no crash, no invisible button.
 */
const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL;

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-sm hover:opacity-90",
  secondary: "border border-[var(--color-line)] bg-white text-[var(--color-ink)] hover:bg-black/[0.03]",
};

export default function CheckoutButton({
  children,
  variant = "primary",
  className = "",
  plan,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  /** Optional plan name, sent with the conversion event. */
  plan?: string;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (!checkoutUrl) {
    return (
      <button
        type="button"
        className={classes}
        onClick={() => {
          console.warn("[checkout] NEXT_PUBLIC_CHECKOUT_URL is not set, so this button has nowhere to go.");
        }}
      >
        {children}
      </button>
    );
  }

  return (
    <a href={checkoutUrl} className={classes} onClick={() => track("conversion", { plan })}>
      {children}
    </a>
  );
}
