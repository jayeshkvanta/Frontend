import type { Metadata, Viewport } from "next";
import "./globals.css";
import Script from "next/script";
import { Inter } from "next/font/google";
import { SITE_URL } from "./lib/site";

// Self-hosted Inter (no request to Google at runtime) for the whole website.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sunce Renewables | Solar Inverter, Design, EPC & PMC, SCADA",
    template: "%s | Sunce Renewables",
  },
  description:
    "Sunce Renewables: solar inverter repair, AMC & O&M; solar, substation & transmission line design with PMC; solar EPC; and IoT & SCADA plant monitoring across India.",
  keywords: [
    "solar inverter repair",
    "solar inverter services India",
    "solar inverter maintenance",
    "solar inverter AMC",
    "solar inverter breakdown service",
    "PCB repair for solar inverter",
    "SCADA monitoring solar plant",
    "solar O&M services",
    "solar inverter repair Noida",
    "renewable energy services India",
    "solar EPC company",
    "solar PMC services",
    "solar design engineering",
    "substation design",
    "solar IoT monitoring",
  ],
  applicationName: "Sunce Renewables",
  authors: [{ name: "Sunce Renewables Pvt. Ltd." }],
  creator: "Sunce Renewables Pvt. Ltd.",
  publisher: "Sunce Renewables Pvt. Ltd.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Sunce Renewables",
    title: "Sunce Renewables | Solar Inverter, Design, EPC & PMC, SCADA",
    description:
      "Solar inverter services, design, EPC & PMC, and IoT & SCADA monitoring from one expert team in Noida, serving all of India.",
    images: [
      {
        url: "/hero.webp",
        width: 1200,
        height: 630,
        alt: "Sunce Renewables solar services team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunce Renewables | Solar Inverter, Design, EPC & PMC, SCADA",
    description:
      "Solar inverter services, design, EPC & PMC, and IoT & SCADA monitoring across India.",
    images: ["/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "Solar Energy Services",
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida",
    "business:contact_data:locality": "Noida",
    "business:contact_data:country_name": "India",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Sunce ERP" />
        <meta name="theme-color" content="#faf9f7" />
  
        
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-PRBL3WKYKV"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', 'G-PRBL3WKYKV');
  `}
</Script>

      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
