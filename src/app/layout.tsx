import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/Layout";
import { JsonLd } from "@/components/Sections";
import { site } from "@/lib/site";
import { cities } from "@/lib/cities";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "We Buy Houses for Cash in the GTA | House Cash Buyer",
    template: "%s | House Cash Buyer",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: site.name,
    url: site.url,
    title: "We Buy Houses for Cash in the GTA | House Cash Buyer",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  description: site.description,
  address: { "@type": "PostalAddress", addressRegion: "ON", addressCountry: "CA" },
  areaServed: cities.map((c) => ({ "@type": "City", name: `${c.name}, ON` })),
  priceRange: "$$",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${geist.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-slate-800">
        <JsonLd data={orgLd} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
