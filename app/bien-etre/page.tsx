"use client";

import Link from "next/link";
import { useLang } from "@/lib/LanguageContext";

export default function BienEtrePage() {
  const { t } = useLang();
  const b = t.bienEtre;

  return (
    <>
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{b.tag}</p>
          <h1 className="font-['Playfair_Display'] text-3xl md:text-5xl lg:text-6xl font-light" style={{ whiteSpace: "pre-line" }}>
            {b.title}
          </h1>
        </div>
      </section>

      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{b.piscineTag}</p>
            <h2 className="section-title mb-4">{b.piscineTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{b.piscineText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed mb-8">{b.piscineText2}</p>
            <div className="grid grid-cols-2 gap-4">
              {b.piscineFeatures.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-[#6b7c4e]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c9935a] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="img-placeholder aspect-square rounded-sm" />
            <div className="img-placeholder aspect-square rounded-sm mt-8" />
          </div>
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{b.detente}</p>
            <h2 className="section-title mb-4">{b.detenteTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{b.detenteText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed">{b.detenteText2}</p>
          </div>
        </div>
      </section>

      <section className="relative py-28 text-center overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-[#2c2416]/70" />
        <div className="relative z-10 text-white max-w-2xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">{b.ctaTitle}</h2>
          <div className="divider" />
          <Link href="/reservation" className="btn-primary inline-block">{b.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}

