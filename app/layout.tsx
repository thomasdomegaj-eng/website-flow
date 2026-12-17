import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { business } from "@/lib/business";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "FLOWCOAT | Powder Coating Sydney & St Marys", template: "%s | FLOWCOAT" },
  description: "Commercial powder coating in St Marys, Sydney for metal parts, fabrications, architectural metalwork, production batches and oversized components.",
  openGraph: {
    title: "FLOWCOAT | Powder Coating Sydney & St Marys",
    description: "Commercial powder coating from St Marys for metal parts, fabrications, architectural metalwork and production batches across Sydney.",
    url: siteUrl,
    siteName: "FLOWCOAT",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: "Commercial powder coating in St Marys for metal parts, fabrications, architectural metalwork, production batches and oversized components.",
    telephone: business.phoneHref,
    email: business.email,
    logo: `${siteUrl}/assets/brand/flowcoat-master-logo.png`,\n    sameAs: [business.instagramUrl],
    address: {
      "@type": "PostalAddress",
      ...business.address,
    },
    areaServed: { "@type": "City", name: "Sydney" },
    url: siteUrl,
  };

  return (
    <html lang="en-AU">
      <body>
        <a href="#main" className="fixed left-3 top-3 z-50 -translate-y-24 bg-white p-3 font-bold focus:translate-y-0">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
