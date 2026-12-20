import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Public_Sans,
  Tiro_Devanagari_Hindi,
} from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ORG, SITE_URL } from "@/data/site";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari"],
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Sahaara Sangati — Restoring hope in Vasai–Virar since 2002",
    template: "%s — Sahaara Sangati",
  },
  description:
    "Sahaara Sangati is a secular non-governmental organisation working alongside HIV-affected families, children, women and the elderly in Virar, Vasai, Nallasopara and Naigaon.",
  applicationName: "Sahaara Sangati",
  keywords: [
    "Sahaara Sangati",
    "NGO Vasai Virar",
    "HIV care Maharashtra",
    "Nallasopara NGO",
    "HIV care Vasai Virar",
    "awareness programmes",
    "balwadi",
    "women's empowerment",
  ],
  authors: [{ name: "Sahaara Sangati" }],
  creator: "Sahaara Sangati",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Sahaara Sangati",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ed780d",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const ORGANISATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: ORG.name,
  email: ORG.email,
  foundingDate: String(ORG.founded),
  identifier: ORG.registration,
  description:
    "A secular, non-governmental organisation working alongside families in the Vasai–Virar region since 2002.",
  areaServed: ORG.areas,
  sameAs: ORG.socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${publicSans.variable} ${tiroDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANISATION_SCHEMA).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
