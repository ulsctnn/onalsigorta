import Script from "next/script";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.onalsigorta.com";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: "Önal Sigorta",
  alternateName: "Onal Sigorta",
  description:
    "1975 yılında Nuri Önal tarafından Elazığ'da kurulan bağımsız sigorta acentesi. Trafik sigortası, kasko, konut, sağlık, DASK ve daha fazlası.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/logo.png`,
  telephone: "+904242181261",
  email: "necakay23@hotmail.com",
  foundingDate: "1975",
  founder: { "@type": "Person", name: "Nuri Önal" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Şehit İlhanlar Cad. Şedele Apt. No: 4/4",
    addressLocality: "Elazığ",
    addressRegion: "Elazığ",
    postalCode: "23000",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.67562,
    longitude: 39.22181,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
  areaServed: { "@type": "Country", name: "Turkey" },
  hasMap: "https://maps.google.com/?q=Önal+Sigorta+Elazığ",
});

export default function JsonLd() {
  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      strategy="beforeInteractive"
    >
      {schema}
    </Script>
  );
}
