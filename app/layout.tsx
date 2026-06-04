import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = "https://luckideal.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LUCK IDEAL — Professional Construction Equipment Rental",
    template: "%s | LUCK IDEAL",
  },
  description:
    "LUCK IDEAL offers premium construction equipment rental — excavators, bulldozers, cranes, loaders and more. Reliable machinery solutions, fast delivery and 24/7 support for contractors, builders and engineers.",
  keywords: [
    "construction equipment rental",
    "excavator rental",
    "bulldozer rental",
    "crane rental",
    "heavy machinery rental",
    "construction machinery",
    "LUCK IDEAL",
    "equipment hire",
  ],
  authors: [{ name: "LUCK IDEAL" }],
  creator: "LUCK IDEAL",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "LUCK IDEAL",
    title: "LUCK IDEAL — Professional Construction Equipment Rental",
    description:
      "Reliable machinery solutions for every project. Rent excavators, cranes, bulldozers and more with fast delivery and 24/7 support.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "LUCK IDEAL Construction Equipment Rental",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUCK IDEAL — Professional Construction Equipment Rental",
    description:
      "Reliable machinery solutions for every project. Premium construction equipment rental.",
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#060d1f",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LUCK IDEAL",
  description: "Professional Construction Equipment Rental",
  url: siteUrl,
  telephone: "+998-93-903-86-44",
  email: "rentals@luckideal.uz",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sanoat ko'chasi 12",
    addressLocality: "Tashkent",
    addressCountry: "UZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
