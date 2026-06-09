"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-red-500/[0.04] blur-[100px] pointer-events-none" />
      <div className="relative text-center max-w-lg">
        <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">Bir Sorun Oluştu</p>
        <h1 className="text-3xl font-bold text-white mb-4">Beklenmeyen Hata</h1>
        <p className="text-white/40 text-sm leading-relaxed mb-10">
          Sayfa yüklenirken bir sorun oluştu. Lütfen tekrar deneyin veya bizi arayın.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-block px-8 py-3 rounded-full border border-[#C9A84C]/40 text-gold text-sm font-semibold hover:bg-[#C9A84C]/10 transition-colors duration-300"
          >
            Tekrar Dene
          </button>
          <Link
            href="/"
            className="inline-block px-8 py-3 rounded-full border border-white/10 text-white/50 text-sm hover:text-white hover:border-white/20 transition-colors duration-300"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </section>
  );
}
