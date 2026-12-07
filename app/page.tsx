"use client";

import Link from "next/link";
import Image from "next/image";
import { appartements } from "@/data/appartements";
import AppartementCard from "@/components/AppartementCard";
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
        {/* Image principale jour */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero/hero-main.jpg"
            alt="Domaine des Grottes - Maison d'hôtes Latrach"
            fill
            priority
            className="object-cover"
            onError={() => {}}
          />
          {/* Fallback si image absente */}
          <div className="img-placeholder absolute inset-0 -z-10" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#2c2416]/50 via-[#2c2416]/30 to-[#2c2416]/65" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <p className="text-[#c9935a] text-xs tracking-[0.35em] uppercase mb-6 font-light drop-shadow">
            {h.heroTag}
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-6 drop-shadow-lg">
            {h.heroTitle}<br />
            <em>{h.heroTitleItalic}</em>
          </h1>
          <div className="divider" />
          <p className="text-white/85 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow">
            {h.heroText}
          </p>
          <Link href="/domaine" className="btn-primary">{h.heroCta}</Link>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs tracking-widest uppercase">{h.heroScroll}</span>
          <div className="w-px h-10 bg-white/30" />
        </div>
      </section>

      {/* ── CONCEPT ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.conceptTag}</p>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>{h.conceptTitle}</h2>
            <div className="divider" />
            <p className="text-[#8c7b6b] max-w-2xl mx-auto text-lg">{h.conceptSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: "01", title: h.concept1Title, text: h.concept1Text },
              { num: "02", title: h.concept2Title, text: h.concept2Text },
              { num: "03", title: h.concept3Title, text: h.concept3Text },
              { num: "04", title: h.concept4Title, text: h.concept4Text },
            ].map(({ num, title, text }) => (
              <div key={num} className="border border-[#e8ddd0] p-8 hover:border-[#c9935a] transition-colors duration-300">
                <p className="font-['Playfair_Display'] text-4xl text-[#e8ddd0] mb-4">{num}</p>
                <h3 className="font-['Playfair_Display'] text-lg text-[#2c2416] mb-3">{title}</h3>
                <p className="text-[#8c7b6b] text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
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
          {/* Image coucher de soleil */}
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
            <Image
              src="/images/hero/hero-sunset.jpg"
              alt="Coucher de soleil sur le Domaine des Grottes"
              fill
              className="object-cover"
              onError={() => {}}
            />
            <div className="img-placeholder absolute inset-0 -z-10" />
          </div>
        </div>
      </section>

      {/* ── CHIFFRES ── */}
      <section className="bg-[#6b7c4e] py-16">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            ["5", h.stat1],
            ["3", h.stat2],
            ["1", h.stat3],
            ["∞", h.stat4],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-['Playfair_Display'] text-4xl md:text-5xl font-light mb-2">{num}</p>
              <p className="text-white/70 text-sm tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── APPARTEMENTS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{h.suitesTag}</p>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>{h.suitesTitle}</h2>
            <div className="divider" />
            <p className="text-[#8c7b6b] max-w-xl mx-auto">{h.suitesText}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {appartements.map((appt) => (
              <AppartementCard key={appt.id} appt={appt} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/appartements" className="btn-outline">{h.suitesCta}</Link>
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

      {/* ── CTA FINAL avec image coucher de soleil ── */}
      <section className="relative py-36 text-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/hero-sunset.jpg"
            alt="Coucher de soleil Latrach"
            fill
            className="object-cover"
            onError={() => {}}
          />
          <div className="img-placeholder absolute inset-0 -z-10" />
        </div>
        <div className="absolute inset-0 bg-[#2c2416]/70" />
        <div className="relative z-10 text-white max-w-3xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-light mb-4">
            {h.ctaTitle}<br /><em>{h.ctaTitleItalic}</em>
          </h2>
          <div className="divider" />
          <p className="text-white/75 mb-10 text-lg">{h.ctaText}</p>
          <Link href="/reservation" className="btn-primary">{h.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}
