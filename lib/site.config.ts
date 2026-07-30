/**
 * SINGLE SOURCE OF TRUTH for this site's brand and copy.
 *
 * Every page, component and metadata tag reads from here. Edit this file to
 * rebrand the whole site: name, tagline, brand colour, the tool's own labels,
 * the SEO copy sections and the FAQ. Nothing user-visible is hard-coded.
 *
 * The brand colour is applied at runtime: app/layout.tsx sets `--color-brand`
 * on <html> from `site.brandColor`, and every Tailwind `brand` utility
 * (bg-brand, text-brand, border-brand, ring-brand) reads that variable. The
 * value in app/globals.css is only the fallback for when this file is missing.
 *
 * Colour format: any valid CSS colour. OKLCH is preferred because the
 * hover/tint shades are derived from it with color-mix().
 */
export const site = {
  /** Business name. Appears in the nav, metadata, footer and body copy. */
  brand: "Pagecount",
  /** One line, under ~60 characters. Used in the <title> and the footer. */
  tagline: "Word count and reading time, instantly",
  /** Brand colour token. Drives every accent on the site. */
  brandColor: "oklch(0.58 0.15 165)",
  /** Absolute URL of the deployed site. Used for canonical metadata. */
  url: "https://example.com",

  nav: [
    { label: "The tool", href: "#tool" },
    { label: "How it works", href: "#how" },
    { label: "Uses", href: "#uses" },
    { label: "FAQ", href: "#faq" },
  ],

  hero: {
    badge: "Free, no sign-up",
    headline: "Count words and reading time without leaving the page",
    sub: "Paste your text, get the numbers. It runs in your browser, so nothing you paste is uploaded, stored or logged.",
    ctaPrimary: "Get the Pro tools",
    ctaSecondary: "Try it below",
    note: "No account, no upload, no limits.",
  },

  /** Labels for the tool pane itself. The pane is a stub, see components/ToolPane.tsx. */
  tool: {
    title: "Paste your text",
    hint: "Everything below updates as you type. Nothing leaves this browser tab.",
    placeholder: "Paste or type here...",
    resetLabel: "Clear",
    /** Reading speed used for the estimate, in words per minute. */
    wordsPerMinute: 220,
    emptyState: "Nothing to count yet.",
  },

  how: {
    headline: "How it works",
    sub: "Three steps, no account, no upload.",
    steps: [
      { title: "Paste your text", body: "Drop in a draft, an article, an essay or a script. Any length." },
      { title: "Read the numbers", body: "Words, characters and reading time update on every keystroke." },
      { title: "Keep writing", body: "Trim to the target and copy the text straight back out." },
    ],
  },

  uses: {
    headline: "What people use it for",
    sub: "The same three numbers solve a surprising number of small problems.",
    items: [
      {
        title: "Hitting a word limit",
        body: "Essays, applications and submissions usually come with a hard ceiling. Watch the count while you cut rather than pasting into a document to check.",
      },
      {
        title: "Sizing a talk or a video",
        body: "Reading time at a natural pace is a good proxy for spoken length, so you can tell early whether a script fits the slot.",
      },
      {
        title: "Planning an article",
        body: "Editors brief in words, not pages. Check the draft against the brief before you file it rather than after.",
      },
      {
        title: "Keeping copy tight",
        body: "Landing pages, adverts and emails are read in seconds. Seeing the reading time next to the words makes the trim obvious.",
      },
    ],
  },

  /** Straight-talking SEO body copy. Keep it truthful: it is indexed as claims. */
  about: {
    headline: "Why the numbers differ between tools",
    paragraphs: [
      "A word count is not one agreed number. Splitting on whitespace, counting hyphenated compounds as one word or two, and whether numerals count at all are all choices, and different tools make them differently. This page splits on whitespace and counts each run of non-space characters as one word, which is what most word limits assume.",
      "Reading time is an estimate, not a measurement. It is the word count divided by an assumed reading speed, and real speeds vary widely with the reader and the material. Treat the figure as a rough guide for sizing a piece, not as a promise about any particular reader.",
    ],
  },

  faqs: [
    { q: "Is my text uploaded anywhere?", a: "No. The counting happens in your browser and the text never leaves the page." },
    { q: "Is there a length limit?", a: "No hard limit. Very long documents may slow your browser down, nothing more." },
    { q: "How is reading time calculated?", a: "Word count divided by an assumed reading speed. It is an estimate, not a measurement." },
    { q: "Do I need an account?", a: "No. The tool is free to use with no sign-up." },
  ],

  /** Copy for the email-capture block. Posts to NEXT_PUBLIC_EMAIL_CAPTURE_URL. */
  emailCapture: {
    headline: "Told when the Pro tools land",
    sub: "One short email when something ships. No drip sequence, no newsletter.",
    button: "Keep me posted",
    placeholder: "you@example.com",
    success: "You are on the list. Check your inbox to confirm.",
    error: "That did not go through. Try again in a moment.",
    /** Tagged on every submission so the backend knows which form fired. */
    source: "site_form",
  },

  finalCta: {
    headline: "Want the batch and export tools?",
    sub: "The free page stays free. Pro adds bulk files, saved targets and CSV export.",
    cta: "Get the Pro tools",
  },

  footer: {
    note: "A single-purpose tool that does one job and does not ask for your email to do it.",
    links: [
      { label: "How it works", href: "#how" },
      { label: "FAQ", href: "#faq" },
    ],
  },
} as const;

export type Site = typeof site;
