import { site } from "@/lib/site.config";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ToolPane from "@/components/ToolPane";
import CheckoutButton from "@/components/CheckoutButton";
import EmailCapture from "@/components/EmailCapture";

/**
 * FAQ structured data. Search engines and answer engines both read it, and it
 * is the cheapest SEO win on a tool page. Keep it generated from site.faqs so
 * the markup can never drift from the visible answers.
 */
function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <SiteNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="brand-glow pointer-events-none absolute inset-x-0 top-0 h-[400px]" />
        <div className="relative mx-auto max-w-3xl px-6 pt-16 pb-10 text-center sm:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-xs font-medium text-[var(--color-muted)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {site.hero.badge}
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
            {site.hero.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]">{site.hero.sub}</p>
          <p className="mt-4 text-xs text-[var(--color-muted)]">{site.hero.note}</p>
        </div>
      </section>

      {/* The tool */}
      <section id="tool" className="mx-auto max-w-3xl px-6 pb-20">
        <ToolPane />
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-[var(--color-line)] bg-[var(--color-surface)] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.how.headline}</h2>
            <p className="mt-4 text-[var(--color-muted)]">{site.how.sub}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {site.how.steps.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-[var(--color-line)] bg-white p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section id="uses" className="mx-auto max-w-5xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.uses.headline}</h2>
          <p className="mt-4 text-[var(--color-muted)]">{site.uses.sub}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {site.uses.items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[var(--color-line)] bg-white p-6 shadow-sm">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Long-form SEO copy */}
      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{site.about.headline}</h2>
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-5 leading-relaxed text-[var(--color-muted)]">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">Questions, answered</h2>
        <div className="mt-10 divide-y divide-[var(--color-line)] overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white">
          {site.faqs.map((faq) => (
            <details key={faq.q} className="group px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-medium">
                {faq.q}
                <span className="ml-4 text-xl text-[var(--color-muted)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-[var(--color-muted)]">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA + email capture */}
      <section id="cta" className="mx-auto max-w-5xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-8 py-14 text-center text-white shadow-xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.finalCta.headline}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">{site.finalCta.sub}</p>
          <div className="mt-8 flex justify-center">
            <CheckoutButton variant="secondary" className="border-0">
              {site.finalCta.cta}
            </CheckoutButton>
          </div>
          <div className="mx-auto mt-12 max-w-md border-t border-white/20 pt-10">
            <p className="font-semibold">{site.emailCapture.headline}</p>
            <p className="mt-2 text-sm text-white/85">{site.emailCapture.sub}</p>
            <div className="mt-6">
              <EmailCapture tone="onBrand" />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FaqJsonLd />
    </main>
  );
}
