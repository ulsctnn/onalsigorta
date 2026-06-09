import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

export const metadata: Metadata = {
  title: "İletişim | Önal Sigorta — Elazığ Sigorta Teklifi",
  description:
    "Elazığ'da sigorta teklifi almak için Önal Sigorta ile iletişime geçin. Ücretsiz danışmanlık, hızlı poliçe. ☎ 0 424 218 12 61",
  alternates: { canonical: `${siteUrl}/iletisim` },
  openGraph: {
    title: "İletişim | Önal Sigorta — Elazığ",
    description:
      "Elazığ'da sigorta teklifi alın. Trafik, kasko, konut, sağlık ve daha fazlası için ücretsiz danışmanlık.",
    url: `${siteUrl}/iletisim`,
    siteName: "Önal Sigorta",
    locale: "tr_TR",
    type: "website",
  },
};

export default function IletisimLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
