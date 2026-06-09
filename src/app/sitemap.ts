import { MetadataRoute } from "next";

export const dynamic = "force-static";
import { services } from "@/lib/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceUrls = services.map((s) => ({
    url: `${siteUrl}/hizmetler/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${siteUrl}/hizmetler`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${siteUrl}/hakkimizda`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.7 },
    { url: `${siteUrl}/iletisim`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.8 },
    { url: `${siteUrl}/gizlilik-politikasi`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${siteUrl}/cerez-politikasi`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${siteUrl}/kvkk`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    ...serviceUrls,
  ];
}
