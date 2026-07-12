"use client";

import Link from "next/link";
import { suites } from "@/data/suites";
import SuiteCard from "@/components/SuiteCard";
import { Mountain, Bike, Bird, Flower2, Sunset, Waves } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function HomePage() {
  const { t } = useLang();
  const h = t.home;

  const activities = [
    { icon: Mountain, label: h.actRando, desc: h.actRandoDesc },
    { icon: Bike, label: h.actVtt, desc: h.actVttDesc },
    { icon: Bird, label: h.actOrnith, desc: h.actOrnithDesc },
    { icon: Flower2, label: h.actFlore, desc: h.actFloreDesc },
    { icon: Sunset, label: h.actSunset, desc: h.actSunsetDesc },
    { icon: Waves, label: h.actPiscine, desc: h.actPiscineDesc },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2c2416]/60 via-[#2c2416]/40 to-[#2c2416]/70" />
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <p className="text-[#c9935a] text-xs tracking-[0.35em] uppercase mb-6 font-light">
            {h.heroTag}
          </p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-light leading-tight mb-6">
            {h.heroTitle}<br />
            <em>{h.heroTitleItalic}</em>
          </h1>
          <div className="divider" />
          <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            {h.heroText}
          </p>
          <Link href="/reservation" className="btn-primary">{h.heroCta}</Link>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest uppercase">{h.heroScroll}</span>
          <div className="w-px h-10 bg-white/30" />
        </div>
      </section>

      {/* ── INTRO DOMAINE ── */}
      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.domaineTag}</p>
            <h2 className="section-title mb-4" style={{ whiteSpace: "pre-line" }}>{h.domaineTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">{h.domaineText1}</p>
            <p className="text-[#8c7b6b] leading-relaxed mb-8">{h.domaineText2}</p>
            <Link href="/domaine" className="btn-outline">{h.domaineCta}</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="img-placeholder aspect-[3/4] rounded-sm" />
            <div className="img-placeholder aspect-[3/4] rounded-sm mt-8" />
          </div>
        </div>
      </section>

      {/* ── CHIFFRES ── */}
      <section className="bg-[#6b7c4e] py-16">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            ["5", h.stat1],
            ["6", h.stat2],
            ["1", h.stat3],
            ["∞", h.stat4],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-['Playfair_Display'] text-5xl font-light mb-2">{num}</p>
              <p className="text-white/70 text-sm tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SUITES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.suitesTag}</p>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>{h.suitesTitle}</h2>
            <div className="divider" />
            <p className="text-[#8c7b6b] max-w-xl mx-auto">{h.suitesText}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suites.map((suite) => (
              <SuiteCard key={suite.id} suite={suite} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/suites" className="btn-outline">{h.suitesCta}</Link>
          </div>
        </div>
      </section>

      {/* ── EXPÉRIENCES ── */}
      <section className="py-24 bg-[#f5efe6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.expTag}</p>
            <h2 className="section-title">{h.expTitle}</h2>
            <div className="divider" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {activities.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="text-center bg-white p-6 shadow-sm">
                <div className="w-12 h-12 bg-[#f5efe6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon size={22} className="text-[#6b7c4e]" />
                </div>
                <h4 className="font-['Playfair_Display'] text-base mb-1">{label}</h4>
                <p className="text-xs text-[#8c7b6b]">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/experiences" className="btn-outline">{h.expCta}</Link>
          </div>
        </div>
      </section>

      {/* ── PISCINE ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.piscineTag}</p>
            <h2 className="section-title mb-4" style={{ whiteSpace: "pre-line" }}>{h.piscineTitle}</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-8">{h.piscineText}</p>
            <Link href="/bien-etre" className="btn-outline">{h.piscineCta}</Link>
          </div>
        </div>
      </section>

      {/* ── RESTAURATION ── */}
      <section className="py-24 bg-[#2c2416] text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.restoTag}</p>
            <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4" style={{ whiteSpace: "pre-line" }}>{h.restoTitle}</h2>
            <div className="divider-left" />
            <p className="text-white/70 leading-relaxed mb-4">{h.restoText1}</p>
            <p className="text-white/70 leading-relaxed mb-8">{h.restoText2}</p>
            <Link href="/restauration" className="btn-primary">{h.restoCta}</Link>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="relative py-32 text-center overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-[#2c2416]/75" />
        <div className="relative z-10 text-white max-w-2xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-light mb-4">
            {h.ctaTitle}<br /><em>{h.ctaTitleItalic}</em>
          </h2>
          <div className="divider" />
          <p className="text-white/75 mb-10">{h.ctaText}</p>
          <Link href="/reservation" className="btn-primary">{h.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}
