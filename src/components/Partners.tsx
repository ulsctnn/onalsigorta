import Image from "next/image";

const partners = [
  { name: "Ray Sigorta",      file: "ray-sigorta.png" },
  { name: "Türkiye Sigorta",  file: "turkiye-sigorta.png" },
  { name: "HDI",              file: "hdi.png" },
  { name: "Mapfre",           file: "mapfre.png" },
  { name: "Quick",            file: "quick.png" },
];

/* Listeyi 2× çoğalt — sonsuz döngü için */
const track = [...partners, ...partners];

export default function Partners() {
  return (
    <section className="py-14 border-y border-white/[0.06] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-8 text-center">
        <p className="text-white/25 text-xs tracking-[0.3em] uppercase">
          Anlaşmalı Olduğumuz Şirketler
        </p>
      </div>

      {/* Fade edges */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #050505, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #050505, transparent)" }} />

        <div className="marquee-track">
          {track.map((p, i) => (
            <div
              key={`${p.file}-${i}`}
              className="flex items-center justify-center flex-shrink-0 group"
              style={{ width: 280, paddingLeft: 44, paddingRight: 44 }}
            >
              <div className="relative h-20 w-full opacity-45 group-hover:opacity-95 transition-opacity duration-500 grayscale group-hover:grayscale-0 transition-[filter]">
                <Image
                  src={`/partners/${p.file}`}
                  alt={p.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
