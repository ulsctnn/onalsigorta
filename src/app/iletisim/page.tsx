"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { fadeUp, stagger } from "@/lib/animations";
import { ShinyButton } from "@/components/ui/ShinyButton";

const contactItems = [
  {
    icon: "◎",
    label: "Adres",
    value: "Şehit İlhanlar Cad. Şedele Apt. No: 4/4\nElazığ Merkez",
    href: null,
  },
  { icon: "☎", label: "Telefon", value: "0 424 218 12 61", href: "tel:+904242181261" },
  { icon: "☏", label: "Mobil", value: "0 530 322 00 23", href: "tel:+905303220023" },
  { icon: "✉", label: "E-posta", value: "necakay23@hotmail.com", href: "mailto:necakay23@hotmail.com" },
  {
    icon: "◷",
    label: "Çalışma Saatleri",
    value: "Pazartesi – Cuma: 09:00 – 18:00\nCumartesi: 10:00 – 14:00",
    href: null,
  },
];

export default function IletisimPage() {
  const [form, setForm] = useState({
    ad: "",
    telefon: "",
    email: "",
    konu: "",
    mesaj: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name:    form.ad,
          phone:   form.telefon,
          email:   form.email,
          subject: `Teklif Talebi: ${form.konu}`,
          message: form.mesaj,
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    "w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#C9A84C]/40 focus:bg-white/[0.06] transition-all duration-300";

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
            Bize Ulaşın
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-6"
          >
            İletişim
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Elazığ ofisimizden Türkiye&apos;nin 81 iline hizmet veriyoruz. Sizi de bekliyoruz.
          </motion.p>
        </div>
      </section>

      {/* Main */}
      <section className="pb-28 px-6 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 pt-16">
          {/* Contact info */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.h2 variants={fadeUp} className="text-2xl font-bold mb-8">
              İletişim Bilgileri
            </motion.h2>

            <motion.ul variants={stagger} className="space-y-5 mb-10">
              {contactItems.map((item) => (
                <motion.li key={item.label} variants={fadeUp} className="flex gap-4 group">
                  <div className="w-10 h-10 glass rounded-xl flex items-center justify-center flex-shrink-0 text-gold/50 group-hover:text-gold group-hover:border-gold/20 transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/30 text-xs uppercase tracking-wider mb-1">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white/70 text-sm leading-relaxed whitespace-pre-line group-hover:text-white hover:text-gold transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white/70 text-sm leading-relaxed whitespace-pre-line group-hover:text-white transition-colors">
                        {item.value}
                      </div>
                    )}
                  </div>
                </motion.li>
              ))}
            </motion.ul>

            {/* Google Maps */}
            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden border border-white/[0.08]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231.51161886023905!2d39.22180649398352!3d38.67562209533738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4076c07b42f149d3%3A0x3b5fe9e56f006485!2sRay%20Sigorta!5e0!3m2!1str!2str!4v1781011711090!5m2!1str!2str"
                width="100%"
                height="280"
                style={{ border: 0, display: "block", filter: "invert(0.9) hue-rotate(180deg) saturate(0.8)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Önal Sigorta Konum"
              />
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-7">Teklif / Mesaj Formu</h2>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 glass-gold rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-gold text-2xl">✦</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Mesajınız İletildi!</h3>
                <p className="text-white/50 text-sm mb-8 leading-relaxed">
                  En kısa sürede size geri dönüş yapacağız. Teşekkür ederiz.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ ad: "", telefon: "", email: "", konu: "", mesaj: "" });
                  }}
                  className="text-gold text-sm font-semibold hover:text-gold-light transition-colors"
                >
                  ← Yeni mesaj gönder
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                variants={stagger}
                initial="hidden"
                animate="show"
                className="space-y-4"
              >
                <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">Ad Soyad *</label>
                    <input
                      type="text"
                      name="ad"
                      required
                      value={form.ad}
                      onChange={handleChange}
                      placeholder="Ad Soyadınız"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">Telefon *</label>
                    <input
                      type="tel"
                      name="telefon"
                      required
                      value={form.telefon}
                      onChange={handleChange}
                      placeholder="0500 000 00 00"
                      className={inputCls}
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">E-posta</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="ornek@email.com"
                    className={inputCls}
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">Konu *</label>
                  <select
                    name="konu"
                    required
                    value={form.konu}
                    onChange={handleChange}
                    className={`${inputCls} appearance-none`}
                  >
                    <option value="" className="bg-[#0c0c0c]">Sigorta türü seçin…</option>
                    {[
                      "Trafik Sigortası",
                      "Kasko",
                      "Tamamlayıcı Sağlık Sigortası",
                      "Yurtdışı Seyahat Sigortası",
                      "Konut Sigortası",
                      "DASK",
                      "İnşaat Sigortası",
                      "Nakliyat Sigortası",
                      "ALL RISK Sigorta",
                      "Diğer",
                    ].map((o) => (
                      <option key={o} className="bg-[#0c0c0c]">{o}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">Mesajınız</label>
                  <textarea
                    name="mesaj"
                    rows={4}
                    value={form.mesaj}
                    onChange={handleChange}
                    placeholder="İhtiyacınızı kısaca açıklayın…"
                    className={`${inputCls} resize-none`}
                  />
                </motion.div>

                <motion.div variants={fadeUp} className="pt-2">
                  <ShinyButton type="submit" disabled={loading} className="w-full py-4 text-sm font-bold" filled>
                    {loading ? "Gönderiliyor…" : "Gönder →"}
                  </ShinyButton>
                  {error && (
                    <p className="text-red-400/80 text-xs text-center mt-3">
                      Bir hata oluştu. Lütfen tekrar deneyin veya bizi arayın.
                    </p>
                  )}
                  <p className="text-xs text-white/20 text-center mt-4">
                    * zorunlu alanlar. Bilgileriniz üçüncü taraflarla paylaşılmaz.
                  </p>
                </motion.div>
              </motion.form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
