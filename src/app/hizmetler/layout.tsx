import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

export const metadata: Metadata = {
  title: "Sigorta Hizmetleri | Önal Sigorta — Elazığ",
  description:
    "Elazığ'da trafik sigortası, kasko, sağlık, DASK, konut, nakliyat ve daha fazlası. Önal Sigorta ile 1975'ten bu yana güvenilir sigorta çözümleri.",
  alternates: { canonical: `${siteUrl}/hizmetler` },
  openGraph: {
    title: "Sigorta Hizmetleri | Önal Sigorta — Elazığ",
    description:
      "Elazığ'ın en köklü sigorta acentesi Önal Sigorta'dan 9 farklı sigorta ürünü. 1975'ten bu yana güven.",
    url: `${siteUrl}/hizmetler`,
    siteName: "Önal Sigorta",
    locale: "tr_TR",
    type: "website",
  },
};

export default function HizmetlerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
