"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { fadeUp, stagger } from "@/lib/animations";
import { ShinyButton } from "@/components/ui/ShinyButton";

const values = [
  { num: "01", title: "Güvenilirlik", desc: "Yarım asrı aşkın kesintisiz hizmetimiz, güvenin en güçlü kanıtıdır." },
  { num: "02", title: "Uzmanlık", desc: "50+ yıllık sektör tecrübesi ve bağımsız acente yapısıyla en doğru çözümü sunuyoruz." },
  { num: "03", title: "Şeffaflık", desc: "Poliçe detaylarından primlerine kadar her konuda açık ve dürüstüz." },
  { num: "04", title: "Müşteri Odaklılık", desc: "Her müşterimizin ihtiyacı farklıdır; çözümlerimizi buna göre özelleştiririz." },
];

const milestones = [
  { year: "1975", event: "Nuri Önal tarafından Elazığ'da Önal Sigorta kuruldu." },
  { year: "1985", event: "Bölgenin önde gelen bağımsız sigorta acentelerinden biri oldu." },
  { year: "2000", event: "Türkiye'nin 81 iline hizmet verecek yapıya kavuşuldu." },
  { year: "2010", event: "Dijital altyapı güçlendirilerek online poliçe hizmeti başlatıldı." },
  { year: "2020", event: "Geniş bir hizmet portföyüyle 9 farklı sigorta ürünü sunulmaya başlandı." },
  { year: "2025", event: "50. kuruluş yılında büyümeye ve yenilemeye devam ediliyor." },
];

export default function HakkimizdaPage() {
  return (
    <>
      {/* Header */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 glow-top pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#C9A84C]/[0.05] blur-[100px] rounded-full pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs tracking-[0.25em] uppercase mb-4"
          >
            1975&apos;ten Bu Yana
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-6"
          >
            Hakkımızda
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Elazığ&apos;dan Türkiye&apos;nin 81 iline, 50 yılı aşkın güvenle.
          </motion.p>
        </div>
      </section>

      {/* Story + Stats */}
      <section className="py-20 px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-4">
              Hikayemiz
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-6">
              Nuri Önal&apos;ın
              <br />
              <span className="text-white/40">Köklü Mirası</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="space-y-4 text-white/50 text-sm leading-relaxed">
              <p>
                Önal Sigorta, 1975 yılında Nuri Önal tarafından Elazığ&apos;da küçük bir acente olarak hayata geçirilmiştir. O günden bu yana kesintisiz büyüyerek bölgenin en köklü ve güvenilir sigorta acentelerinden biri hâline gelmiştir.
              </p>
              <p>
                Kurulduğu günden itibaren bağımsız acente kimliğimizi koruyarak müşterilerimize tek bir şirkete bağlı kalmaksızın onlarca sigorta şirketinin tekliflerini karşılaştırma imkânı sunuyoruz. Bu yapı, size her zaman en uygun fiyatı ve en geniş güvenceyi sağlamamıza olanak tanımaktadır.
              </p>
              <p>
                Bugün Türkiye&apos;nin 81 iline ulaşan ağımızla; trafik sigortasından kaskoya, konut sigortasından inşaat ve nakliyat sigortasına kadar geniş bir yelpazede hizmet vermeye devam ediyoruz.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "1975", label: "Kuruluş Yılı" },
              { value: "50+", label: "Yıllık Deneyim" },
              { value: "81", label: "İle Hizmet" },
              { value: "9", label: "Sigorta Ürünü" },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="glass-gold rounded-2xl p-6 text-center">
                <div className="text-2xl font-black text-gold mb-1">{s.value}</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12">
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-3">
              Kilometre Taşları
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold">
              50 Yıllık Yolculuk
            </motion.h2>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
            <div className="absolute left-[72px] top-0 bottom-0 w-px bg-white/[0.06]" />
            {milestones.map((m) => (
              <motion.div key={m.year} variants={fadeUp} className="flex gap-8 items-start mb-8 group">
                <div className="w-16 flex-shrink-0 text-right">
                  <span className="text-gold font-black text-sm">{m.year}</span>
                </div>
                <div className="relative flex-shrink-0 mt-1">
                  <div className="w-3 h-3 rounded-full border border-gold/40 bg-[#050505] group-hover:border-gold group-hover:bg-gold/20 transition-all duration-300" />
                </div>
                <p className="text-white/50 text-sm leading-relaxed pt-0.5 group-hover:text-white/70 transition-colors">
                  {m.event}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12">
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-3">
              İlkelerimiz
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold">
              Değerlerimiz
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass rounded-2xl p-6 group hover:border-[#C9A84C]/20 transition-all duration-500"
              >
                <span className="text-gold/30 font-black text-3xl font-mono block mb-4 group-hover:text-gold/60 transition-colors">
                  {v.num}
                </span>
                <h3 className="font-bold text-white mb-2 group-hover:text-gold-light transition-colors">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-white/[0.06]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto glass-gold rounded-3xl px-10 py-16 text-center"
        >
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Elazığ ve 81 İl</p>
          <h2 className="text-3xl md:text-4xl font-black mb-5">50 Yıllık Güven, Sizinle</h2>
          <p className="text-white/50 text-sm mb-10 max-w-lg mx-auto leading-relaxed">
            Nuri Önal&apos;ın 1975&apos;te kurduğu bu köklü acenteyle sigorta ihtiyaçlarınızı güvenle çözün.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ShinyButton href="/iletisim" className="px-10 py-4 text-sm" filled>
              İletişime Geçin →
            </ShinyButton>
            <Link href="/hizmetler" className="btn-ghost inline-block px-10 py-4 rounded-full text-sm">
              Hizmetlerimiz
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
