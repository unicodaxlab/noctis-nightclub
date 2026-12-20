import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Syne } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import { social } from "@/config/social";
import { venue } from "@/config/venue";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  robots: { index: false, follow: false }, // concept site
  metadataBase: new URL(venue.siteUrl),
  title: { default: venue.seo.defaultTitle, template: venue.seo.titleTemplate },
  description: venue.seo.defaultDescription,
  applicationName: venue.name,
  keywords: [
    `best nightclub in ${venue.city}`,
    `nightclubs in ${venue.city}`,
    `best nightlife in ${venue.city}`,
    `VIP table bookings ${venue.city}`,
    `club events this weekend ${venue.city}`,
    `DJs performing in ${venue.city}`,
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: venue.name,
    title: venue.seo.defaultTitle,
    description: venue.seo.defaultDescription,
    images: [{ url: venue.seo.ogImage, width: 1200, height: 630, alt: `${venue.name} nightclub` }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#050409",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** LocalBusiness / NightClub structured data — only output once venue details are real. */
function StructuredData() {
  if (!venue.seo.publishStructuredData) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    name: venue.name,
    url: venue.siteUrl,
    image: venue.seo.ogImage,
    telephone: venue.contact.phoneHref,
    email: venue.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: venue.address.line1,
      addressLocality: venue.address.city,
      postalCode: venue.address.postcode,
      addressCountry: "GB",
    },
    geo: { "@type": "GeoCoordinates", latitude: venue.geo.lat, longitude: venue.geo.lng },
    sameAs: [social.instagram.url, social.tiktok.url, social.facebook.url],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${syne.variable} ${inter.variable} ${instrument.variable}`}>
      <body>
        <div role="note" className="concept-note">
          Concept website by{" "}
          <a href="https://unicodax.com" style={{ color: "inherit", textDecoration: "underline" }}>unicodax Lab</a>. NOCTIS is a fictional nightclub. Events, artists, prices and reviews are demonstration content.
        </div>
        <StructuredData />
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <CookieConsent />
          {/*
            Optional tracking goes here, gated by consent, e.g.
            <ConsentGate category="analytics"><Script src="https://…" strategy="afterInteractive" /></ConsentGate>
          */}
        </Providers>
      </body>
    </html>
  );
}
