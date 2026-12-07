"use client";

import Link from "next/link";
import { Coffee, UtensilsCrossed, Heart } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function RestaurationPage() {
  const { t } = useLang();
  const r = t.restauration;

  return (
    <>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{r.tag}</p>
          <h1 className="font-['Playfair_Display'] text-3xl md:text-5xl lg:text-6xl font-light" style={{ whiteSpace: "pre-line" }}>
            {r.title}
          </h1>
        </div>
      </section>

      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">{r.introText}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
          <div>
            <div className="w-12 h-12 bg-[#f5efe6] rounded-full flex items-center justify-center mb-5">
              <Coffee size={22} className="text-[#c9935a]" />
            </div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{r.breakfastTag}</p>
            <h2 className="section-title mb-4">{r.breakfastTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-6">{r.breakfastText}</p>
            <ul className="space-y-2">
              {r.breakfastItems.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#6b7c4e]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c9935a]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f5efe6]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-5">
              <UtensilsCrossed size={22} className="text-[#c9935a]" />
            </div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{r.dinnerTag}</p>
            <h2 className="section-title mb-4">{r.dinnerTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{r.dinnerText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed mb-6">{r.dinnerText2}</p>
            <div className="flex items-start gap-3 bg-white p-4 text-sm text-[#6b7c4e]">
              <Heart size={16} className="text-[#c9935a] mt-0.5 shrink-0" />
              <span>{r.dinnerNote}</span>
            </div>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      <section className="py-16 bg-[#2c2416] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{r.ambianceTag}</p>
          <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">{r.ambianceQuote}</h2>
          <div className="divider" />
          <Link href="/contact" className="btn-outline inline-block">{r.ambianceBtn}</Link>
        </div>
      </section>
    </>
  );
}

