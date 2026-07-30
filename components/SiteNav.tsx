import Link from "next/link";
import { site } from "@/lib/site.config";
import CheckoutButton from "@/components/CheckoutButton";

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {site.brand}
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-[var(--color-muted)] md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--color-ink)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <CheckoutButton className="px-4 py-2">{site.hero.ctaPrimary}</CheckoutButton>
      </div>
    </header>
  );
}
