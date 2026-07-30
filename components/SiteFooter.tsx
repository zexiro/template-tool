import Link from "next/link";
import { site } from "@/lib/site.config";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-[var(--color-ink)]">{site.brand}</p>
          <p className="mt-1 max-w-sm">{site.footer.note}</p>
        </div>
        <nav className="flex flex-wrap items-center gap-6">
          {site.footer.links.map((link) => (
            <Link key={link.label} href={link.href} className="transition hover:text-[var(--color-ink)]">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-10 text-xs text-[var(--color-muted)]">
        &copy; {new Date().getFullYear()} {site.brand}. All rights reserved.
      </div>
    </footer>
  );
}
