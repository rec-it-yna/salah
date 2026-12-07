"use client";

import Link from "next/link";
import { Mountain, Bike, Bird, Flower2, Sunset, Waves, TreePine, Sun } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

const ICONS = [Mountain, Bike, Bird, Flower2, Sunset, Waves, TreePine, Sun];

export default function ExperiencesPage() {
  const { t } = useLang();
  const e = t.experiences;

  return (
    <>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{e.tag}</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">{e.title}</h1>
        </div>
      </section>

      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">{e.introText}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {e.activities.map((act, i) => {
            const Icon = ICONS[i] ?? Mountain;
            return (
              <div key={i} className="flex gap-6 p-8 bg-[#faf7f2] hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                  <Icon size={24} className="text-[#6b7c4e]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl mb-2">{act.title}</h3>
                  <p className="text-[#8c7b6b] text-sm leading-relaxed mb-3">{act.desc}</p>
                  <span className="text-xs text-[#c9935a] uppercase tracking-wide">â± {act.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-[#6b7c4e] text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">{e.ctaTitle}</h2>
          <div className="divider" />
          <p className="text-white/75 mb-8">{e.ctaText}</p>
          <Link href="/reservation" className="btn-primary inline-block">{e.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}

