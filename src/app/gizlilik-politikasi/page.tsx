import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gizlilik Politikası | Önal Sigorta",
  description: "Önal Sigorta gizlilik politikası — kişisel verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi.",
};

export default function GizlilikPolitikasiPage() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Yasal</p>
        <h1 className="text-4xl font-black text-white mb-3">Gizlilik Politikası</h1>
        <p className="text-white/30 text-sm mb-12">Son güncelleme: Haziran 2025</p>

        <div className="space-y-10 text-white/55 text-sm leading-relaxed">
          <div>
            <h2 className="text-white font-bold text-lg mb-3">1. Veri Sorumlusu</h2>
            <p>
              Bu politika, <strong className="text-white">Önal Sigorta</strong> (Şehit İlhanlar Cad. Şedele Apt. No: 4/4, Elazığ Merkez) tarafından
              yürütülen web sitesine ilişkindir. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında
              veri sorumlusu Önal Sigorta&apos;dır.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">2. Toplanan Veriler</h2>
            <p className="mb-3">Web sitemizi ziyaret ettiğinizde veya iletişim formumuzu doldurduğunuzda aşağıdaki veriler işlenebilir:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Ad, soyad</li>
              <li>Telefon numarası</li>
              <li>E-posta adresi</li>
              <li>Talep ettiğiniz sigorta türü ve mesaj içeriği</li>
              <li>Teknik veriler: IP adresi, tarayıcı türü, ziyaret saati (Google Analytics aracılığıyla, yalnızca onay verilmesi halinde)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">3. Verilerin İşlenme Amacı</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>İletişim taleplerinize yanıt vermek</li>
              <li>Sigorta teklifi hazırlamak</li>
              <li>Yasal yükümlülükleri yerine getirmek</li>
              <li>Site kullanımını analiz etmek ve geliştirmek (yalnızca onay ile)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">4. Üçüncü Taraf Hizmetler</h2>
            <p>
              İletişim formu üzerinden gönderilen mesajlar, <strong className="text-white">Web3Forms</strong> hizmeti aracılığıyla iletilmektedir.
              Onay vermeniz halinde Google Analytics çerezleri aktif olabilir. Verileriniz satılmaz, üçüncü taraflarla
              hizmet sunumu dışında paylaşılmaz.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">5. Veri Saklama Süresi</h2>
            <p>
              Form verileri, yalnızca talebinizi yanıtlamak için gerekli süre boyunca saklanır. Yasal zorunluluk
              olmadığı sürece kişisel veriler 2 yıldan uzun süre saklanmaz.
            </p>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">6. Haklarınız</h2>
            <p className="mb-3">KVKK madde 11 kapsamında aşağıdaki haklara sahipsiniz:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenmişse bilgi talep etme</li>
              <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
              <li>Verilerin silinmesini ya da yok edilmesini talep etme</li>
              <li>İşlemenin kısıtlanmasını talep etme</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold text-lg mb-3">7. İletişim</h2>
            <p>
              Gizlilik haklarınızı kullanmak veya sorularınız için:{" "}
              <a href="mailto:necakay23@hotmail.com" className="text-gold hover:underline">
                necakay23@hotmail.com
              </a>{" "}
              adresine yazabilirsiniz.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex gap-6">
          <Link href="/kvkk" className="text-gold text-sm hover:underline">KVKK Aydınlatma Metni</Link>
          <Link href="/cerez-politikasi" className="text-gold text-sm hover:underline">Çerez Politikası</Link>
          <Link href="/" className="text-white/30 text-sm hover:text-white/60">← Ana Sayfa</Link>
        </div>
      </div>
    </section>
  );
}
