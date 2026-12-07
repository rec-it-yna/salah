"use client";

import Link from "next/link";
import { useLang } from "@/lib/LanguageContext";

export default function DomainePage() {
  const { t } = useLang();
  const d = t.domaine;

  return (
    <>
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{d.tag}</p>
          <h1 className="font-['Playfair_Display'] text-3xl md:text-5xl lg:text-6xl font-light" style={{ whiteSpace: "pre-line" }}>
            {d.title}
          </h1>
        </div>
      </section>

      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed mb-6">{d.introText1}</p>
          <p className="text-[#8c7b6b] text-lg leading-relaxed">{d.introText2}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{d.archTag}</p>
            <h2 className="section-title mb-4">{d.archTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{d.archText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed">{d.archText2}</p>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      <section className="bg-[#f5efe6]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div className="img-placeholder aspect-[4/3] rounded-sm md:order-last" />
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{d.oliveTag}</p>
            <h2 className="section-title mb-4">{d.oliveTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{d.oliveText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed">{d.oliveText2}</p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{d.ecoTag}</p>
            <h2 className="section-title mb-4">{d.ecoTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{d.ecoText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed">{d.ecoText2}</p>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      <section className="py-20 bg-[#6b7c4e] text-white text-center">
        <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">{d.ctaTitle}</h2>
        <div className="divider" />
        <Link href="/reservation" className="btn-primary inline-block">{d.ctaBtn}</Link>
      </section>
    </>
  );
}

