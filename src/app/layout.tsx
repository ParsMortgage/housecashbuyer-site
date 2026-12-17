import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/Layout";
import { JsonLd } from "@/components/Sections";
import { site } from "@/lib/site";
import { cities } from "@/lib/cities";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"] });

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
    <html lang="en-CA" className={`${inter.variable} ${jakarta.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <JsonLd data={orgLd} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
