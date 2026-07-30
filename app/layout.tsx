import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { site } from "@/lib/site.config";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: `${site.brand} | ${site.tagline}`,
  description: site.hero.sub,
  openGraph: {
    title: `${site.brand} | ${site.tagline}`,
    description: site.hero.sub,
    url: site.url,
    siteName: site.brand,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // The brand colour is threaded from lib/site.config.ts into the CSS variable
  // that every Tailwind `brand` utility reads. One edit retypes the whole site.
  const brandVars = { "--color-brand": site.brandColor } as CSSProperties;

  return (
    <html lang="en" style={brandVars}>
      <body>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
