import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["600", "700", "800", "900"],
  display: "swap",
  preload: true,
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],   // removed 700 — Montserrat handles bold headings
  display: "swap",
  preload: true,
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#0A0F1C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://acceleratemedia.rw";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Accelerate Media Rwanda | Rwanda's First In-Bus Digital Advertising Network",
    template: "%s | Accelerate Media Rwanda"
  },
  description: "Reach 850,000+ commuters daily through Rwanda's premier in-bus digital advertising network. High-definition synchronized screens across Kigali and 10 regional commercial districts.",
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
      { url: "/icon.png" },
      { url: "/favicon.ico" }
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Accelerate Media Rwanda | In-Bus Digital Advertising Network",
    description: "Captive commuter attention. 850k+ daily reach across 11 commercial districts. Modernize your brand share of voice.",
    url: siteUrl,
    siteName: "Accelerate Media Rwanda",
    locale: "en_RW",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Accelerate Media Rwanda - In-Bus Digital Advertising Network",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accelerate Media Rwanda | Rwanda's First In-Bus Digital Advertising Network",
    description: "Reach thousands of commuters daily through high-impact digital screens across Rwanda's leading transport routes.",
    images: ["/og-image.png"],
    creator: "@AccelerateMediaRW",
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
        "@id": "https://acceleratemedia.rw/#organization",
        "name": "Accelerate Media Rwanda Ltd.",
        "url": "https://acceleratemedia.rw",
        "logo": "https://acceleratemedia.rw/logo.png",
        "description": "Rwanda's first and largest in-bus digital advertising network operating across Kigali and 10 regional commercial capitals.",
        "foundingDate": "2023",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kigali Heights, 4th Floor, West Wing, KG 7 Ave",
          "addressLocality": "Kigali",
          "addressRegion": "Kigali City",
          "postalCode": "P.O. Box 7120",
          "addressCountry": "RW"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+250-796-883-398",
          "contactType": "corporate sales",
          "areaServed": "RW",
          "availableLanguage": ["English", "French", "Kinyarwanda"]
        },
        "sameAs": [
          "https://www.linkedin.com/company/accelerate-media-rwanda",
          "https://twitter.com/AccelerateMediaRW"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://acceleratemedia.rw/#localbusiness",
        "name": "Accelerate Media Rwanda",
        "image": "https://acceleratemedia.rw/og-image.png",
        "priceRange": "$$",
        "telephone": "+250 796 883 398",
        "email": "hello@acceleratemedia.rw",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "KG 7 Ave, Kimihurura",
          "addressLocality": "Kigali",
          "addressCountry": "RW"
        }
      }
    ]
  };

  return (
    <html 
      lang="en" 
      className={`${montserrat.variable} ${inter.variable} h-full antialiased scroll-smooth`}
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
