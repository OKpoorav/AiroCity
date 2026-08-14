import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Airocity Visas — B2B visa filing partner for travel agents";
const description =
  "Preferred partner for B2B visa filing since 2009. Exclusive agency rates, bulk submissions, document scrutiny, consulate appointment booking, meet and assist at VFS and 24×7 partner support. Offices in Delhi, Mumbai, Chennai and Guwahati.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s | Airocity Visas",
  },
  description,
  applicationName: site.name,
  keywords: [
    "B2B visa filing",
    "visa agent India",
    "travel agent visa partner",
    "tourist visa India",
    "business visa India",
    "visa consultant Delhi",
    "bulk visa filing",
    "VFS meet and assist",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: site.url,
    title,
    description,
    images: [
      {
        url: site.logo,
        width: 1304,
        height: 326,
        alt: "Airocity Visas — your visa partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@airocity_visas",
    creator: "@airocity_visas",
    title,
    description,
    images: [site.logo],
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
  category: "travel",
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#405868",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body
        className={`${archivo.variable} ${instrument.variable} ${plexMono.variable} antialiased`}
      >
        <a
          href="#main"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
