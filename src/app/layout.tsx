import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SkipToContent } from "@/components/SkipToContent";
import { StructuredData } from "@/components/StructuredData";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const apexFont = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-apex", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.beharkabashi.com";
const ogImage = "/images/og/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Apex Agency | Rrjete sociale, Google dhe faqe interneti në Mitrovicë",
  description: "Postime, stories dhe reels për Facebook dhe Instagram, profili në Google dhe faqe interneti për bizneset lokale. Dy postimet e para falas.",
  keywords: ["Apex Agency", "rrjete sociale", "menaxhim Instagram", "menaxhim Facebook", "Google Business", "faqe interneti", "Mitrovicë", "Kosovë"],
  authors: [{ name: "Behar Kabashi" }],
  openGraph: {
    title: "Apex Agency | Rrjete sociale, Google dhe faqe interneti në Mitrovicë",
    description: "Postime, stories dhe reels për Facebook dhe Instagram, profili në Google dhe faqe interneti për bizneset lokale. Dy postimet e para falas.",
    type: "website",
    locale: "sq_AL",
    siteName: "Apex Agency",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Apex Agency | Rrjete sociale, Google dhe faqe interneti në Mitrovicë",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Agency | Rrjete sociale, Google dhe faqe interneti në Mitrovicë",
    description: "Postime, stories dhe reels për Facebook dhe Instagram, profili në Google dhe faqe interneti për bizneset lokale. Dy postimet e para falas.",
    images: [
      ogImage
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq" className={`light ${apexFont.variable}`}>
      <body className="antialiased">
        <StructuredData />
        <GoogleAnalytics />
        <SkipToContent />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
