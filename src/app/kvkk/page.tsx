import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | Önal Sigorta",
  description: "Önal Sigorta KVKK aydınlatma metni — 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında haklarınız.",
};

export default function KvkkPage() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Yasal</p>
        <h1 className="text-4xl font-black text-white mb-3">KVKK Aydınlatma Metni</h1>
        <p className="text-white/30 text-sm mb-12">
          6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında — Son güncelleme: Haziran 2025
        </p>

        <div className="space-y-10 text-white/55 text-sm leading-relaxed">
          <div>
            <h2 className="text-white font-bold text-lg mb-3">Veri Sorumlusu</h2>
            <div className="glass rounded-xl p-5 text-xs space-y-1">
              <p><span className="text-white/40">Unvan:</span> <span className="text-white/70">Önal Sigorta</span></p>
              <p><span className="text-white/40">Adres:</span> <span className="text-white/70">Şehit İlhanlar Cad. Şedele Apt. No: 4/4, Elazığ Merkez</span></p>
              <p><span className="text-white/40">Telefon:</span> <span className="text-white/70">0 424 218 12 61</span></p>
              <p><span className="text-white/40">E-posta:</span>{" "}
                <a href="mailto:necakay23@hotmail.com" className="text-gold hover:underline">necakay23@hotmail.com</a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">İşlenen Kişisel Veriler</h2>
            <p className="mb-3">Web sitemiz üzerinden iletişim formunu doldurduğunuzda işlenen kişisel veriler:</p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>Kimlik bilgileri: Ad, soyad</li>
              <li>İletişim bilgileri: Telefon numarası, e-posta adresi</li>
              <li>Talep bilgileri: Sigorta türü tercihi, mesaj içeriği</li>
              <li>İşlem güvenliği verileri: IP adresi (yalnızca sistem güvenliği amacıyla)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">İşlenme Amaçları ve Hukuki Sebepleri</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-white/60 py-2 pr-4 font-semibold">Amaç</th>
                    <th className="text-left text-white/60 py-2 font-semibold">Hukuki Dayanak (KVKK m.5)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  <tr>
                    <td className="py-2.5 pr-4 text-white/50">İletişim talebine yanıt verme</td>
                    <td className="py-2.5 text-white/50">m.5/2-e — Meşru menfaat</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white/50">Sigorta teklifi hazırlama</td>
                    <td className="py-2.5 text-white/50">m.5/2-c — Sözleşme kurulması</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white/50">Site istatistikleri</td>
                    <td className="py-2.5 text-white/50">m.5/1 — Açık rıza (çerez onayı)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Verilerin Aktarılması</h2>
            <p>
              Kişisel verileriniz, iletişim formunun teknik altyapısını sağlayan <strong className="text-white">Web3Forms</strong> hizmetine aktarılmaktadır.
              Bu aktarım, yalnızca mesajın e-posta olarak iletilmesi amacıyla ve sınırlı ölçüde gerçekleşmektedir.
              Verileriniz başka üçüncü taraflarla paylaşılmaz, satılmaz veya kiralanmaz.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Veri Saklama Süreleri</h2>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>İletişim form verileri: Yanıt verilmesinin ardından en fazla 2 yıl</li>
              <li>Analitik veriler: Google Analytics politikasına göre 14 ay</li>
              <li>Yasal yükümlülük gerektiren veriler: İlgili mevzuatta öngörülen süre</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Veri Sahibinin Hakları (KVKK m.11)</h2>
            <p className="mb-3">Kişisel verilerinizle ilgili olarak aşağıdaki haklara sahipsiniz:</p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme</li>
              <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
              <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
              <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
              <li>Silinmesini veya yok edilmesini isteme</li>
              <li>Düzeltme/silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme</li>
              <li>İşlenen verilerin münhasıran otomatik sistemlerle analiz edilmesi sonucunda aleyhinize bir sonucun ortaya çıkmasına itiraz etme</li>
              <li>Kanuna aykırı işleme nedeniyle zararın giderilmesini talep etme</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">Başvuru Yöntemi</h2>
            <p>
              Haklarınızı kullanmak için{" "}
              <a href="mailto:necakay23@hotmail.com" className="text-gold hover:underline">
                necakay23@hotmail.com
              </a>{" "}
              adresine kimliğinizi doğrulayan bilgilerle birlikte yazılı başvuru yapabilirsiniz.
              Başvurularınız en geç 30 gün içinde yanıtlanır. Başvurunun reddedilmesi, yetersiz
              bulunması veya süresinde yanıt verilmemesi halinde Kişisel Verileri Koruma Kurulu&apos;na
              şikâyette bulunma hakkınız saklıdır.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex gap-6">
          <Link href="/gizlilik-politikasi" className="text-gold text-sm hover:underline">Gizlilik Politikası</Link>
          <Link href="/cerez-politikasi" className="text-gold text-sm hover:underline">Çerez Politikası</Link>
          <Link href="/" className="text-white/30 text-sm hover:text-white/60">← Ana Sayfa</Link>
        </div>
      </div>
    </section>
  );
}
