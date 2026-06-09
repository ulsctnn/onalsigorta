"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { fadeUp, stagger } from "@/lib/animations";
import { services } from "@/lib/services";
import Partners from "@/components/Partners";
import { ShinyButton } from "@/components/ui/ShinyButton";

const stats = [
  { value: "1975", label: "Kuruluş Yılı" },
  { value: "50+", label: "Yıllık Deneyim" },
  { value: "81", label: "İle Hizmet" },
  { value: "9", label: "Sigorta Ürünü" },
];

const whyUs = [
  {
    num: "01",
    title: "Köklü Deneyim",
    desc: "1975'ten bu yana kesintisiz hizmet veren Önal Sigorta, sektörün en köklü acentelerinden biridir.",
  },
  {
    num: "02",
    title: "81 İle Hizmet",
    desc: "Elazığ merkezli yapımızla Türkiye'nin tüm illerine poliçe düzenleme ve danışmanlık hizmeti sunuyoruz.",
  },
  {
    num: "03",
    title: "Bağımsız Acente",
    desc: "Hiçbir şirkete bağlı olmadan, onlarca sigorta şirketinin tekliflerini karşılaştırarak size en iyisini sunuyoruz.",
  },
  {
    num: "04",
    title: "Hızlı Poliçe",
    desc: "Telefon veya yüz yüze görüşmeyle dakikalar içinde poliçenizi hazırlayıp teslim ediyoruz.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 glow-top pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#C9A84C]/[0.06] blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-white/[0.02] blur-[80px] pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-medium text-white/60 tracking-widest uppercase">
              Elazığ &mdash; 1975&apos;ten Bu Yana 81 İle Hizmet
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-6"
          >
            Sizi ve
            <br />
            <span className="text-gold">Değerlerinizi</span>
            <br />
            Koruyoruz
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Nuri Önal tarafından 1975 yılında Elazığ&apos;da kurulan Önal Sigorta, yarım asrı aşkın deneyimiyle Türkiye&apos;nin 81 iline güvenilir sigorta çözümleri sunar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <ShinyButton href="/iletisim" className="px-8 py-4 text-base" filled>
              Ücretsiz Teklif Al →
            </ShinyButton>
            <Link href="/hizmetler" className="btn-ghost px-8 py-4 rounded-full text-base">
              Hizmetleri Keşfet
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex items-center justify-center gap-2 text-white/30 text-sm"
          >
            <span>☎</span>
            <a href="tel:+904242181261" className="hover:text-gold transition-colors">
              0 424 218 12 61
            </a>
            <span className="text-white/15">•</span>
            <a href="tel:+905303220023" className="hover:text-gold transition-colors">
              0 530 322 00 23
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-gold/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats ── */}
      <section className="relative py-16 px-6 border-y border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="bg-[#050505] px-8 py-8 text-center"
              >
                <div className="text-3xl font-black text-gold mb-1">{s.value}</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Partners ── */}
      <Partners />

      {/* ── Services ── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-16"
          >
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-3">
              Ürünlerimiz
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold">
              İhtiyacınıza Özel
              <br />
              <span className="text-white/40">Sigorta Çözümleri</span>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {services.slice(0, 3).map((s) => (
              <motion.div key={s.slug} variants={fadeUp}>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="group block glass rounded-2xl p-7 hover:border-[#C9A84C]/20 transition-colors duration-500 cursor-pointer h-full"
                >
                  <div className="mb-5">
                    <s.icon size={22} className="text-gold/50 group-hover:text-gold transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-gold-light transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">{s.shortDesc}</p>
                  <div className="mt-6 flex items-center gap-2 text-xs text-white/25 group-hover:text-gold/60 transition-colors duration-300">
                    <span>Detayları gör</span>
                    <span>→</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link href="/hizmetler" className="btn-ghost inline-block px-8 py-3 rounded-full text-sm">
              Tüm Hizmetleri Görüntüle
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="py-28 px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-3">
              Neden Biz
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6">
              Önal Sigorta
              <br />
              <span className="text-white/40">Farkı</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-base leading-relaxed mb-10">
              1975&apos;ten bu yana Elazığ&apos;da hizmet veren Önal Sigorta, bağımsız acente yapısıyla Türkiye&apos;nin 81 iline ulaşmaktadır. Nuri Önal&apos;ın kurduğu bu köklü acentede, sektördeki onlarca şirketi değerlendirerek size en doğru ve uygun fiyatlı poliçeyi sunuyoruz.
            </motion.p>
            <motion.div variants={fadeUp}>
              <ShinyButton href="/iletisim" className="px-8 py-4 text-sm">
                Hemen Teklif Alın →
              </ShinyButton>
            </motion.div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {whyUs.map((item) => (
              <motion.div
                key={item.num}
                variants={fadeUp}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="glass rounded-xl px-6 py-5 flex gap-5 items-start group hover:border-[#C9A84C]/20 transition-colors duration-300"
              >
                <span className="text-gold/30 font-black text-2xl font-mono leading-none mt-0.5 group-hover:text-gold/60 transition-colors">
                  {item.num}
                </span>
                <div>
                  <div className="font-semibold text-white mb-1 group-hover:text-gold-light transition-colors">
                    {item.title}
                  </div>
                  <div className="text-white/40 text-sm leading-relaxed">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative glass-gold rounded-3xl px-10 py-16 text-center overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#C9A84C]/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Ücretsiz Danışmanlık</p>
              <h2 className="text-3xl md:text-5xl font-black mb-5">Sigorta Sorunuz mu Var?</h2>
              <p className="text-white/50 text-base max-w-xl mx-auto mb-10 leading-relaxed">
                Uzman danışmanlarımız Elazığ ve Türkiye&apos;nin her yerinden müşterimize en uygun sigorta çözümünü bulmaya hazır.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ShinyButton href="/iletisim" className="px-10 py-4 text-base">
                  Bize Ulaşın →
                </ShinyButton>
                <a href="tel:+904242181261" className="btn-ghost inline-block px-10 py-4 rounded-full text-base">
                  ☎ 0 424 218 12 61
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
