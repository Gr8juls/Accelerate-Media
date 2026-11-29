import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getSiteUrl } from "@/lib/siteUrl";
import "@/styles/globals.css";

const inter = localFont({
  src: "./fonts/Inter-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-inter",
});

const montserrat = localFont({
  src: "./fonts/Montserrat-latin.woff2",
  weight: "700 900",
  display: "swap",
  variable: "--font-montserrat",
});

export const viewport: Viewport = {
  themeColor: "#0A0F1C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Accelerate Media Rwanda | Rwanda's First In-Bus Digital Advertising Network",
    template: "%s | Accelerate Media Rwanda"
  },
  description: "Reach 300,000+ daily commuters across 200+ in-bus digital screens in Kigali with Accelerate Media Rwanda.",
  keywords: [
    "Rwanda In-Bus Advertising",
    "Digital Transit Advertising Kigali",
    "DOOH Rwanda",
    "Bus Screen Ads Rwanda",
    "Outdoor Advertising East Africa",
    "Accelerate Media Rwanda",
    "Kigali Commercial Advertising",
    "Intercity Bus Advertising Rwanda",
    "Ritco Ads",
    "Volcano Express Ads"
  ],
  authors: [{ name: "Accelerate Media Rwanda Ltd." }],
  creator: "Accelerate Media Rwanda",
  publisher: "Accelerate Media Rwanda Ltd.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.png?v=3", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=3" }
    ],
    apple: "/apple-touch-icon.png?v=3",
  },
  openGraph: {
    title: "Accelerate Media | Kigali's First In-Bus Digital Network",
    description: "200+ digital buses reaching 300,000+ daily commuters across Kigali.",
    url: siteUrl,
    siteName: "Accelerate Media Rwanda",
    locale: "en_RW",
    type: "website",
    images: [
      {
        url: "/og-image.png?v=4",
        width: 1200,
        height: 630,
        alt: "Accelerate Media — Kigali's First In-Bus Digital Advertising Network",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accelerate Media | Kigali's First In-Bus Digital Network",
    description: "200+ digital buses reaching 300,000+ daily commuters across Kigali.",
    images: ["/og-image.png?v=4"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": "Accelerate Media Rwanda Ltd.",
        "url": siteUrl,
        "logo": `${siteUrl}/logo.png?v=3`,
        "description": "Rwanda's first in-bus digital advertising network reaching 300,000+ daily commuters across 200+ digital buses in Kigali.",
        "foundingDate": "2023",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "KG 9 Ave, House No. 11 (near RDB)",
          "addressLocality": "Kigali",
          "addressRegion": "Kigali City",
          "postalCode": "P.O. Box 5595",
          "addressCountry": "RW"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+250-796-883-398",
          "email": "hello@acceleratemedia.rw",
          "contactType": "corporate sales",
          "areaServed": "RW",
          "availableLanguage": ["English", "French", "Kinyarwanda"]
        },
        "sameAs": [
          "https://instagram.com/acceleratemediarw",
          "https://linkedin.com/company/accelerate-media-rwanda"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#localbusiness`,
        "name": "Accelerate Media Rwanda",
        "image": `${siteUrl}/og-image.png?v=4`,
        "priceRange": "$$",
        "telephone": "+250 796 883 398",
        "email": "hello@acceleratemedia.rw",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB)",
          "addressLocality": "Kigali",
          "addressCountry": "RW"
        }
      }
    ]
  };

  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body 
        suppressHydrationWarning 
        className="min-h-full flex flex-col bg-[#0A0F1C] text-slate-100 font-sans selection:bg-[#FF004F] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
