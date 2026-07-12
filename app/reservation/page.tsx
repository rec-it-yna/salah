"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { suites } from "@/data/suites";
import availability from "@/data/availability.json";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

type AvailabilityData = Record<string, { price: string; unavailable: string[] }>;
const availData = availability as AvailabilityData;

function ReservationContent() {
  const searchParams = useSearchParams();
  const preSelected = searchParams.get("suite") || suites[0].id;
  const [selectedSuite, setSelectedSuite] = useState(preSelected);
  const { t } = useLang();
  const r = t.reservation;

  const suite = suites.find((s) => s.id === selectedSuite) || suites[0];
  const data = availData[selectedSuite] || { price: "Sur demande", unavailable: [] };

  const whatsappMsg = encodeURIComponent(
    `${r.whatsappMessage} ${suite.name} ${r.whatsappMessage2}`
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">{r.tag}</p>
        <h1 className="section-title mb-3">{r.title}</h1>
        <div className="divider" />
        <p className="text-[#8c7b6b] max-w-xl mx-auto">{r.introText}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left: Suite selector */}
        <div>
          <h2 className="font-['Playfair_Display'] text-2xl mb-4">{r.chooseSuite}</h2>
          <div className="space-y-3 mb-8">
            {suites.map((s) => {
              const d = availData[s.id];
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedSuite(s.id)}
                  className={`w-full text-left p-4 border transition-all ${
                    selectedSuite === s.id
                      ? "border-[#6b7c4e] bg-[#6b7c4e]/5"
                      : "border-gray-200 hover:border-[#6b7c4e]/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-['Playfair_Display'] text-base">{s.name}</span>
                    <span className="text-[#c9935a] text-sm font-medium">{d?.price || "Sur demande"}</span>
                  </div>
                  <p className="text-xs text-[#8c7b6b] mt-1 italic">{s.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="bg-[#faf7f2] p-6">
            <h3 className="font-['Playfair_Display'] text-xl mb-2">{suite.name}</h3>
            <p className="text-[#c9935a] text-xs italic mb-3">{suite.subtitle}</p>
            <p className="text-[#8c7b6b] text-sm leading-relaxed mb-4">{suite.description}</p>
            <p className="text-xs text-[#6b7c4e] mb-4">
              <span className="font-medium">{r.idealFor} </span>{suite.ideal}
            </p>
            <div className="flex items-center justify-between border-t border-[#e8ddd0] pt-4">
              <span className="text-sm text-[#8c7b6b]">{r.tarif}</span>
              <span className="font-['Playfair_Display'] text-xl text-[#2c2416]">{data.price}</span>
            </div>
          </div>
        </div>

        {/* Right: Calendar + CTA */}
        <div>
          <h2 className="font-['Playfair_Display'] text-2xl mb-4">{r.checkAvail}</h2>
          <AvailabilityCalendar unavailable={data.unavailable} />

          <div className="mt-8 bg-[#2c2416] text-white p-6">
            <h3 className="font-['Playfair_Display'] text-xl mb-3">{r.howTitle}</h3>
            <p className="text-white/70 text-sm mb-5">{r.howText}</p>
            <div className="space-y-3">
              <a
                href={`https://wa.me/21600000000?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 text-sm hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={18} />
                {r.whatsappBtn}
              </a>
              <a
                href={`mailto:contact@domainedesgrottes.tn?subject=Réservation ${suite.name}`}
                className="flex items-center gap-3 border border-white/30 text-white px-5 py-3 text-sm hover:bg-white/10 transition-colors"
              >
                <Mail size={18} />
                {r.emailBtn}
              </a>
              <a
                href="tel:+21600000000"
                className="flex items-center gap-3 border border-white/30 text-white px-5 py-3 text-sm hover:bg-white/10 transition-colors"
              >
                <Phone size={18} />
                {r.phoneBtn}
              </a>
            </div>
          </div>

          <div className="mt-5 p-4 bg-[#f5efe6] text-xs text-[#8c7b6b]">
            <strong className="text-[#6b7c4e]">{r.conditions}</strong> {r.conditionsText}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReservationPage() {
  return (
    <div className="pt-20 bg-[#faf7f2] min-h-screen">
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[#8c7b6b]">Chargement…</div>}>
        <ReservationContent />
      </Suspense>
    </div>
  );
}
