"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { fadeUp, stagger } from "@/lib/animations";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { services } from "@/lib/services";

export default function HizmetlerPage() {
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
            Kapsamlı Güvence
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-6"
          >
            Hizmetlerimiz
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            1975&apos;ten bu yana 81 ile sunduğumuz sigorta çözümleriyle her ihtiyacınızı karşılıyoruz.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {services.map((s) => (
              <motion.div key={s.slug} variants={fadeUp}>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="group block glass rounded-2xl p-7 hover:border-[#C9A84C]/25 transition-all duration-500 cursor-pointer h-full"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 glass-gold rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-[0_0_20px_rgba(201,168,76,0.2)] transition-shadow duration-300">
                      <s.icon size={18} className="text-gold" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-base font-bold text-white group-hover:text-gold-light transition-colors duration-300">
                      {s.title}
                    </h2>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed mb-6">{s.shortDesc}</p>
                  <div className="flex items-center gap-2 text-xs text-white/25 group-hover:text-gold/70 transition-colors duration-300 mt-auto">
                    <span>Detayları gör</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      →
                    </motion.span>
                  </div>
                </Link>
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
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Ücretsiz Danışmanlık</p>
          <h2 className="text-3xl md:text-4xl font-black mb-5">Hangi Sigorta Size Uygun?</h2>
          <p className="text-white/50 text-sm mb-10 max-w-lg mx-auto leading-relaxed">
            Uzman danışmanlarımız ihtiyaçlarınızı dinleyerek en uygun poliçeyi hazırlar.
          </p>
          <ShinyButton href="/iletisim" className="px-10 py-4 text-sm">
            Ücretsiz Teklif Al →
          </ShinyButton>
        </motion.div>
      </section>
    </>
  );
}
