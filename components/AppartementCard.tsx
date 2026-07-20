"use client";

import Link from "next/link";
import Image from "next/image";
import type { Appartement } from "@/data/appartements";
import { useLang } from "@/lib/LanguageContext";

interface Props {
  appt: Appartement;
  showFull?: boolean;
}

export default function AppartementCard({ appt, showFull = false }: Props) {
  const { t } = useLang();

  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <div className="img-placeholder w-full h-full absolute inset-0 flex items-center justify-center">
          <span className="text-sm opacity-50 italic">{appt.name}</span>
        </div>
        {/* Type badge */}
        <div className="absolute top-4 right-4 bg-[#c9935a] text-white text-xs px-3 py-1 font-medium tracking-wide z-10">
          {appt.type}
        </div>
        <div className="absolute inset-0 bg-[#2c2416]/0 group-hover:bg-[#2c2416]/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-2xl text-[#2c2416]">{appt.name}</h3>
          <span className="text-xs text-[#6b7c4e] border border-[#6b7c4e] px-2 py-0.5 ml-2 shrink-0 mt-1">
            {t.appartements.typeLabel} {appt.type}
          </span>
        </div>
        <p className="text-[#c9935a] text-xs italic mb-3">{appt.subtitle}</p>

        {showFull ? (
          <>
            <p className="text-[#8c7b6b] text-sm leading-relaxed mb-4">{appt.description}</p>
            <p className="text-xs text-[#6b7c4e] mb-4">
              <span className="font-medium">{t.appartements.idealFor} </span>{appt.ideal}
            </p>
            <ul className="flex flex-wrap gap-2 mb-5">
              {appt.amenities.map((a) => (
                <li key={a} className="text-xs bg-[#f5efe6] text-[#6b7c4e] px-3 py-1">
                  {a}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-[#8c7b6b] text-sm leading-relaxed mb-4 line-clamp-3">
            {appt.description}
          </p>
        )}

        <Link href={`/reservation?appt=${appt.id}`} className="btn-outline text-xs py-2 px-4 inline-block">
          {t.appartements.reserver}
        </Link>
      </div>
    </div>
  );
}
