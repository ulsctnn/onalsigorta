import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/services";

const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hizmetler", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              <div className="relative w-9 h-9 flex-shrink-0">
                <Image src="/logo.png" alt="Önal Sigorta Logo" fill className="object-contain" />
              </div>
              <span
                className="font-semibold text-lg text-white italic"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Önal <span className="text-gold not-italic font-bold">Sigorta</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Nuri Önal tarafından 1975&apos;te Elazığ&apos;da kurulan köklü sigorta acentesi. Türkiye&apos;nin 81 iline hizmet.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+904242181261"
                className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors"
              >
                <span className="text-gold/50">☎</span> 0 424 218 12 61
              </a>
              <a
                href="tel:+905303220023"
                className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors"
              >
                <span className="text-gold/50">☏</span> 0 530 322 00 23
              </a>
              <a
                href="mailto:necakay23@hotmail.com"
                className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors"
              >
                <span className="text-gold/50">✉</span> necakay23@hotmail.com
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white/80 font-semibold mb-5 tracking-widest uppercase text-xs">Sayfalar</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/40 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/80 font-semibold mb-5 tracking-widest uppercase text-xs">Hizmetler</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/hizmetler/${s.slug}`}
                    className="text-white/40 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/80 font-semibold mb-5 tracking-widest uppercase text-xs">Adres</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-gold/60 text-sm flex-shrink-0 mt-0.5">◎</span>
                <span className="text-white/40 text-sm leading-relaxed">
                  Şehit İlhanlar Cad.
                  <br />
                  Şedele Apt. No: 4/4
                  <br />
                  Elazığ Merkez
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold/60 text-sm flex-shrink-0 mt-0.5">◷</span>
                <span className="text-white/40 text-sm leading-relaxed">
                  Pzt–Cum 09:00–18:00
                  <br />
                  Cmt 10:00–14:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Önal Sigorta. Tüm hakları saklıdır. — Elazığ, 1975
          </p>
          <div className="flex gap-6">
            <Link href="/gizlilik-politikasi" className="text-white/20 text-xs hover:text-white/50 transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="/cerez-politikasi" className="text-white/20 text-xs hover:text-white/50 transition-colors">
              Çerez Politikası
            </Link>
            <Link href="/kvkk" className="text-white/20 text-xs hover:text-white/50 transition-colors">
              KVKK
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
