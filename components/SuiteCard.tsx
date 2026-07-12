"use client";

import Link from "next/link";
import type { Suite } from "@/data/suites";
import { useLang } from "@/lib/LanguageContext";

interface Props {
  suite: Suite;
  showFull?: boolean;
}

export default function SuiteCard({ suite, showFull = false }: Props) {
  const { t } = useLang();

  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="relative overflow-hidden aspect-[4/3]">
        <div className="img-placeholder w-full h-full absolute inset-0 flex items-center justify-center">
          <span className="text-sm opacity-50 italic">{suite.name}</span>
        </div>
        <div className="absolute inset-0 bg-[#2c2416]/0 group-hover:bg-[#2c2416]/10 transition-colors duration-300" />
      </div>

      <div className="p-6">
        <h3 className="font-['Playfair_Display'] text-xl text-[#2c2416] mb-1">{suite.name}</h3>
        <p className="text-[#c9935a] text-xs italic mb-3">{suite.subtitle}</p>

        {showFull ? (
          <>
            <p className="text-[#8c7b6b] text-sm leading-relaxed mb-4">{suite.description}</p>
            <p className="text-xs text-[#6b7c4e] mb-4">
              <span className="font-medium">{t.suites.idealFor} </span>{suite.ideal}
            </p>
            <ul className="flex flex-wrap gap-2 mb-5">
              {suite.amenities.map((a) => (
                <li key={a} className="text-xs bg-[#f5efe6] text-[#6b7c4e] px-3 py-1">
                  {a}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-[#8c7b6b] text-sm leading-relaxed mb-4 line-clamp-3">
            {suite.description}
          </p>
        )}

        <Link href={`/reservation?suite=${suite.id}`} className="btn-outline text-xs py-2 px-4 inline-block">
          {t.suites.reserver}
        </Link>
      </div>
    </div>
  );
}
