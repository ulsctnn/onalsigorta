"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookie-consent")) {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto bg-[#0e0e0e] border border-white/[0.08] rounded-2xl px-6 py-5 flex flex-col md:flex-row items-start md:items-center gap-4 shadow-2xl">
        <p className="text-white/50 text-sm leading-relaxed flex-1">
          Bu site yalnızca zorunlu çerezler kullanmaktadır.{" "}
          <Link href="/cerez-politikasi" className="text-gold hover:underline">
            Çerez Politikası
          </Link>{" "}
          ve{" "}
          <Link href="/kvkk" className="text-gold hover:underline">
            KVKK
          </Link>{" "}
          kapsamında bilgi alabilirsiniz.
        </p>
        <button
          onClick={dismiss}
          className="px-5 py-2 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/30 text-gold text-sm font-semibold hover:bg-[#C9A84C]/30 transition-colors duration-200 flex-shrink-0"
        >
          Anladım
        </button>
      </div>
    </div>
  );
}
