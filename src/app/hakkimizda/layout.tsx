import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

export const metadata: Metadata = {
  title: "Hakkımızda | Önal Sigorta — Elazığ'ın Köklü Sigorta Acentesi",
  description:
    "1975'ten bu yana Elazığ'da hizmet veren Önal Sigorta'nın hikayesi, değerleri ve 50 yıllık köklü geçmişi. Nuri Önal tarafından kurulan bağımsız sigorta acentesi.",
  alternates: { canonical: `${siteUrl}/hakkimizda` },
  openGraph: {
    title: "Hakkımızda | Önal Sigorta — Elazığ",
    description:
      "1975'ten bu yana Elazığ merkezli Önal Sigorta'nın 50 yıllık yolculuğu. Bağımsız, güvenilir, köklü.",
    url: `${siteUrl}/hakkimizda`,
    siteName: "Önal Sigorta",
    locale: "tr_TR",
    type: "website",
  },
};

export default function HakkimizdaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
