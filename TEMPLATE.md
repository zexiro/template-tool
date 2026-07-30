# template-tool

A single-purpose tool site: hero, the tool itself, SEO copy sections, FAQ and
email capture, all on one page. Next.js App Router, React 19, Tailwind CSS v4,
TypeScript.

This is a **starting point, not a finished product**. You are expected to
restyle it and replace the stub tool with the real one. What follows is the
short list of things that must keep working.

## Start here

`lib/site.config.ts` is the single source of truth for brand and copy. Brand
name, tagline, brand colour, nav, the tool's own labels, the use-case and FAQ
copy: all of it lives in that one file, and every page reads from it.
Rebranding the whole site is one edit there.

The brand colour is threaded like this:

1. `site.brandColor` in `lib/site.config.ts` holds the colour (any CSS colour,
   OKLCH preferred).
2. `app/layout.tsx` sets it as the `--color-brand` custom property on `<html>`.
3. Every Tailwind `brand` utility (`bg-brand`, `text-brand`, `border-brand`,
   `ring-brand`) and the `.bg-brand-soft` / `.text-brand-dark` helpers read that
   variable, so one value retypes the entire site.

The `--color-brand` value in `app/globals.css` is only the fallback. Change
`site.brandColor`, not that line, unless you are changing the whole palette.

## The tool pane

`components/ToolPane.tsx` is the stub. It is a client-side word and reading-time
counter, which exists to prove the shape of the pane, not to be the product.
Replace its logic with the real tool and keep these properties:

- **Client-side by default.** The copy promises that nothing is uploaded. If the
  real tool genuinely needs a server, change the copy in the same commit.
- **Fires `activation`** the first time someone actually uses it. On a tool site
  that single event is the whole funnel.
- **Has an empty state.** It must render sensibly with no input, never blank and
  never crashing.

## You may freely change

- Every string in `lib/site.config.ts`. That is the point of the file.
- The palette in the `@theme` block of `app/globals.css`, plus any tokens you
  want to add (fonts, radii, extra colours).
- The markup, layout and art direction of anything in `app/` and `components/`.
- The whole of `components/ToolPane.tsx`, subject to the three points above.
- New routes, new components, new dependencies.

## Do not break

1. **The Tailwind v4 entry.** Keep `@import "tailwindcss";` and
   `@source "../**/*.{ts,tsx}";` at the top of `app/globals.css`, keep
   `postcss.config.mjs` with the `@tailwindcss/postcss` plugin, and keep
   `app/globals.css` imported from `app/layout.tsx`. Removing any of these
   still builds green and then ships a completely unstyled site.
2. **Env-driven CTA and form.** `components/CheckoutButton.tsx` reads
   `NEXT_PUBLIC_CHECKOUT_URL`; `components/EmailCapture.tsx` posts to
   `NEXT_PUBLIC_EMAIL_CAPTURE_URL` (falling back to `NEXT_PUBLIC_FEEDBACK_URL`).
   Never hard-code a checkout link or a form endpoint. Both must stay graceful
   when unset: warn in the console, never crash, never render a dead link.
3. **The email-capture contract.** POST JSON `{ email, source }`, treat any 2xx
   as accepted. The endpoint records a *pending* subscriber and sends a
   confirmation email, so the success copy must promise a confirmation click,
   not a completed subscription.
4. **PostHog.** Keep `lib/analytics.ts` and the `<Analytics />` mount in
   `app/layout.tsx`. In particular keep the `posthog.register({ company_id })`
   call: the analytics project is shared across companies and that tag is the
   only thing keeping their data apart. Keep the `signup` / `activation` /
   `conversion` event names where they already fire, and keep the whole thing a
   no-op when `NEXT_PUBLIC_POSTHOG_KEY` is unset.
5. **The FAQ structured data.** `FaqJsonLd` in `app/page.tsx` is generated from
   `site.faqs`, so the markup cannot drift from the visible answers. Keep it
   generated. Never add questions to the JSON-LD that are not on the page.
6. **Honest copy.** No invented user counts, testimonials, press logos or
   accuracy claims. The page currently says the text never leaves the browser
   and that reading time is an estimate. Both must stay true of whatever the
   tool becomes.
7. **The build stays green.** `npm run build` and `npm run lint` must both pass
   before you ship.

## Environment variables

| Variable | Used by | Behaviour when unset |
| --- | --- | --- |
| `NEXT_PUBLIC_CHECKOUT_URL` | `CheckoutButton` | Button renders, warns in console, does not navigate |
| `NEXT_PUBLIC_EMAIL_CAPTURE_URL` | `EmailCapture` | Falls back to `NEXT_PUBLIC_FEEDBACK_URL` |
| `NEXT_PUBLIC_FEEDBACK_URL` | `EmailCapture` | Form warns in console, shows success, sends nothing |
| `NEXT_PUBLIC_POSTHOG_KEY` | `lib/analytics.ts` | Analytics fully disabled |
| `NEXT_PUBLIC_POSTHOG_HOST` | `lib/analytics.ts` | Defaults to `https://app.posthog.com` |
| `NEXT_PUBLIC_POSTHOG_COMPANY_ID` | `lib/analytics.ts` | Events are not tagged by company |

All are optional. A fresh clone with no environment at all builds, deploys and
renders correctly.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # must be green before shipping
npm run lint
```

## Layout

```
app/
  layout.tsx      brand colour threading, metadata, analytics mount
  page.tsx        the whole site: hero, tool, SEO sections, FAQ, capture
  globals.css     Tailwind v4 entry and design tokens
components/
  ToolPane.tsx    stub: replace with the real tool
  SiteNav.tsx  SiteFooter.tsx
  CheckoutButton.tsx  EmailCapture.tsx  Analytics.tsx
lib/
  site.config.ts  single source of truth for brand and copy
  analytics.ts    PostHog init and track()
```
