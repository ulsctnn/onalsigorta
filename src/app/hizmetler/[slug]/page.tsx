"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "motion/react";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { fadeUp, stagger } from "@/lib/animations";
import { services, getServiceBySlug } from "@/lib/services";
import { use } from "react";

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 glow-top pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#C9A84C]/[0.05] blur-[100px] rounded-full pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-2 text-white/40 text-sm hover:text-gold transition-colors duration-300"
            >
              ← Tüm Hizmetler
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-14 h-14 glass-gold rounded-2xl flex items-center justify-center flex-shrink-0">
              <service.icon size={24} className="text-gold" strokeWidth={1.5} />
            </div>
            <p className="text-gold text-xs tracking-[0.25em] uppercase">Sigorta Ürünü</p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/55 text-lg max-w-2xl leading-relaxed"
          >
            {service.description}
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto pt-16 grid md:grid-cols-2 gap-12">
          {/* Features */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-5">
              Güvence Kapsamı
            </motion.p>
            <motion.ul variants={stagger} className="space-y-3">
              {service.features.map((f) => (
                <motion.li
                  key={f}
                  variants={fadeUp}
                  className="flex items-start gap-3 group"
                >
                  <span className="text-gold/60 flex-shrink-0 mt-0.5 text-sm group-hover:text-gold transition-colors">
                    ✦
                  </span>
                  <span className="text-white/65 text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                    {f}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Detail + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-gold text-xs tracking-[0.25em] uppercase mb-5">Neden Önal Sigorta?</p>
            <p className="text-white/55 text-sm leading-relaxed mb-8">{service.details}</p>

            <div className="glass-gold rounded-2xl p-7">
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                1975&apos;ten bu yana Elazığ merkezli olarak Türkiye&apos;nin 81 iline hizmet veriyoruz.{" "}
                <strong className="text-gold">{service.title}</strong> için size özel teklif almak ücretsiz ve bağlayıcı değildir.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <ShinyButton href="/iletisim" className="px-6 py-3 text-sm" filled>
                  Teklif Al →
                </ShinyButton>
                <a
                  href="tel:+904242181261"
                  className="btn-ghost px-6 py-3 rounded-full text-sm text-center"
                >
                  ☎ 0 424 218 12 61
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other services */}
      <section className="py-20 px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-10"
          >
            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.25em] uppercase mb-3">
              Diğer Ürünlerimiz
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl font-bold">
              Diğer Hizmetlerimiz
            </motion.h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {otherServices.map((s) => (
              <motion.div key={s.slug} variants={fadeUp}>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="group block glass rounded-xl p-5 hover:border-[#C9A84C]/25 transition-all duration-500"
                >
                  <div className="mb-3">
                    <s.icon size={18} className="text-gold/50 group-hover:text-gold transition-colors" strokeWidth={1.5} />
                  </div>
                  <div className="font-semibold text-sm text-white mb-1 group-hover:text-gold-light transition-colors">
                    {s.title}
                  </div>
                  <div className="text-xs text-white/30 group-hover:text-gold/50 transition-colors">
                    Detay →
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
