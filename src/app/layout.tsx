import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WebGLBackground from "@/components/WebGLBackground";
import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elazığ Sigorta | Önal Sigorta — 1975'ten Bu Yana",
    template: "%s | Önal Sigorta",
  },
  description:
    "Elazığ'ın en köklü sigorta acentesi Önal Sigorta. Trafik sigortası, kasko, konut, sağlık, DASK ve daha fazlası için 0 424 218 12 61. 1975'ten bu yana Türkiye'nin 81 iline hizmet.",
  keywords: [
    "Elazığ sigorta",
    "Elazığ sigorta acentesi",
    "Elazığ kasko",
    "Elazığ trafik sigortası",
    "Elazığ DASK",
    "Elazığ konut sigortası",
    "Elazığ sağlık sigortası",
    "Önal Sigorta",
    "Önal Sigorta Elazığ",
    "sigorta Elazığ",
    "en iyi sigorta Elazığ",
    "ucuz sigorta Elazığ",
    "sigorta acentesi Elazığ",
  ],
  authors: [{ name: "Önal Sigorta" }],
  creator: "Önal Sigorta",
  publisher: "Önal Sigorta",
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
  },
  openGraph: {
    title: "Elazığ Sigorta | Önal Sigorta — 1975'ten Bu Yana",
    description:
      "Elazığ'ın en köklü sigorta acentesi. Trafik, kasko, konut, sağlık, DASK ve daha fazlası. 50 yıllık deneyim, 81 ile hizmet.",
    url: siteUrl,
    siteName: "Önal Sigorta",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: `${siteUrl}/logo.png`,
        width: 512,
        height: 512,
        alt: "Önal Sigorta — Elazığ Sigorta Acentesi",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Elazığ Sigorta | Önal Sigorta",
    description:
      "Elazığ'ın en köklü sigorta acentesi. 1975'ten bu yana trafik, kasko, konut, sağlık ve DASK hizmetleri.",
    images: [`${siteUrl}/logo.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-white">
        <JsonLd />
        <WebGLBackground />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <WhatsAppButton />
      </body>
    </html>
  );
}
