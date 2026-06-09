import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Hizmet Bulunamadı | Önal Sigorta",
    };
  }

  const title = `${service.title} Elazığ | Önal Sigorta`;
  const description = `Elazığ'da ${service.title.toLowerCase()} için Önal Sigorta. ${service.shortDesc} 1975'ten bu yana 81 ile güvenilir hizmet. Ücretsiz teklif alın.`;

  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/hizmetler/${slug}` },
    keywords: [
      `Elazığ ${service.title.toLowerCase()}`,
      `Elazığ ${service.title.toLowerCase()} fiyatları`,
      `${service.title} Elazığ`,
      "Önal Sigorta",
      "Elazığ sigorta",
      "Elazığ sigorta acentesi",
    ],
    openGraph: {
      title,
      description: `Elazığ'da ${service.title.toLowerCase()} hizmeti. ${service.shortDesc}`,
      url: `${siteUrl}/hizmetler/${slug}`,
      siteName: "Önal Sigorta",
      locale: "tr_TR",
      type: "website",
      images: [
        {
          url: `${siteUrl}/logo.png`,
          width: 512,
          height: 512,
          alt: `Önal Sigorta — ${service.title}`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description: `Elazığ'da ${service.title.toLowerCase()} için Önal Sigorta. 1975'ten bu yana güven.`,
      images: [`${siteUrl}/logo.png`],
    },
  };
}

export default function ServiceDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
