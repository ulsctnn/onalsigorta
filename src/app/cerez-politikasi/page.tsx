import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Çerez Politikası | Önal Sigorta",
  description: "Önal Sigorta çerez politikası — sitemizde kullanılan çerezler ve nasıl yönetebileceğiniz hakkında bilgi.",
};

export default function CerezPolitikasiPage() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Yasal</p>
        <h1 className="text-4xl font-black text-white mb-3">Çerez Politikası</h1>
        <p className="text-white/30 text-sm mb-12">Son güncelleme: Haziran 2025</p>

        <div className="space-y-10 text-white/55 text-sm leading-relaxed">
          <div>
            <h2 className="text-white font-bold text-lg mb-3">Çerez Nedir?</h2>
            <p>
              Çerezler (cookies), web sitelerinin tarayıcınıza yerleştirdiği küçük metin dosyalarıdır.
              Siteyi daha işlevsel hale getirmek ve kullanım alışkanlıklarını analiz etmek amacıyla kullanılabilirler.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Kullandığımız Çerezler</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse mt-2">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-white/60 py-2 pr-4 font-semibold">Çerez</th>
                    <th className="text-left text-white/60 py-2 pr-4 font-semibold">Tür</th>
                    <th className="text-left text-white/60 py-2 font-semibold">Amaç</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  <tr>
                    <td className="py-2.5 pr-4 text-white/50">cookie-consent</td>
                    <td className="py-2.5 pr-4 text-white/50">Zorunlu</td>
                    <td className="py-2.5 text-white/50">Çerez tercihini hatırlar — silene kadar kalır.</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white/50">_ga, _ga_*</td>
                    <td className="py-2.5 pr-4 text-gold/60">Analitik</td>
                    <td className="py-2.5 text-white/50">Google Analytics — ziyaretçi istatistikleri. Yalnızca onay verilirse aktif olur.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Çerezleri Nasıl Yönetirsiniz?</h2>
            <p className="mb-3">
              Sitemize ilk girişinizde çerez banner&apos;ı aracılığıyla tercih yapabilirsiniz.
              İstediğiniz zaman tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white/70">Chrome:</strong> Ayarlar → Gizlilik → Çerezler</li>
              <li><strong className="text-white/70">Firefox:</strong> Ayarlar → Gizlilik → Çerezler ve Site Verileri</li>
              <li><strong className="text-white/70">Safari:</strong> Tercihler → Gizlilik → Çerezleri Engelle</li>
              <li><strong className="text-white/70">Edge:</strong> Ayarlar → Gizlilik → Çerezler</li>
            </ul>
            <p className="mt-3 text-white/35">
              Not: Zorunlu çerezlerin engellenmesi sitenin bazı işlevlerini etkileyebilir.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Google Analytics</h2>
            <p>
              Analitik çerezlere onay vermeniz halinde Google Analytics aktif olur. Google&apos;ın veri işleme
              politikasına{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                buradan
              </a>{" "}
              ulaşabilirsiniz.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">İletişim</h2>
            <p>
              Sorularınız için:{" "}
              <a href="mailto:necakay23@hotmail.com" className="text-gold hover:underline">
                necakay23@hotmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex gap-6">
          <Link href="/gizlilik-politikasi" className="text-gold text-sm hover:underline">Gizlilik Politikası</Link>
          <Link href="/kvkk" className="text-gold text-sm hover:underline">KVKK</Link>
          <Link href="/" className="text-white/30 text-sm hover:text-white/60">← Ana Sayfa</Link>
        </div>
      </div>
    </section>
  );
}
