"use client";

import Link from "next/link";
import { appartements } from "@/data/appartements";
import AppartementCard from "@/components/AppartementCard";
import { useLang } from "@/lib/LanguageContext";

export default function AppartementsPage() {
  const { t } = useLang();
  const a = t.appartements;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{a.tag}</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light" style={{ whiteSpace: "pre-line" }}>
            {a.title}
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">{a.introText}</p>
        </div>
      </section>

      {/* Appartements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {appartements.map((appt) => (
              <AppartementCard key={appt.id} appt={appt} showFull />
            ))}
          </div>
        </div>
      </section>

      {/* Ce qui est inclus */}
      <section className="py-14 bg-[#f5efe6]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="font-['Playfair_Display'] text-2xl mb-4">{a.includesTitle}</h3>
          <div className="divider" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {a.includes.map((item) => (
              <div key={item} className="bg-white p-4 text-sm text-[#6b7c4e] text-center shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#2c2416] text-white text-center">
        <h2 className="font-['Playfair_Display'] text-3xl font-light mb-4">{a.ctaTitle}</h2>
        <div className="divider" />
        <Link href="/reservation" className="btn-primary inline-block">{a.ctaBtn}</Link>
      </section>
    </>
  );
}
