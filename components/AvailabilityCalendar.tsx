"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  unavailable: string[];
}

const MONTHS_FR = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];
const DAYS_FR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export default function AvailabilityCalendar({ unavailable }: Props) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const prev = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const next = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div className="bg-white shadow-sm p-6 max-w-sm w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <button onClick={prev} className="p-1 hover:text-[#6b7c4e] transition-colors">
          <ChevronLeft size={18} />
        </button>
        <span className="font-['Playfair_Display'] text-lg">
          {MONTHS_FR[month]} {year}
        </span>
        <button onClick={next} className="p-1 hover:text-[#6b7c4e] transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Days header */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS_FR.map(d => (
          <div key={d} className="text-center text-xs text-[#8c7b6b] py-1 font-medium">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isUnavailable = unavailable.includes(dateStr);
          const isPast = dateStr < todayStr;
          const isToday = dateStr === todayStr;

          return (
            <div
              key={i}
              className={`text-center text-sm py-2 text-center rounded-sm
                ${isPast ? "text-gray-300 cursor-not-allowed" : ""}
                ${isUnavailable && !isPast ? "bg-red-50 text-red-400 line-through cursor-not-allowed" : ""}
                ${!isUnavailable && !isPast ? "hover:bg-[#f5efe6] cursor-pointer text-[#2c2416]" : ""}
                ${isToday ? "ring-1 ring-[#c9935a] font-semibold" : ""}
              `}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-5 text-xs text-[#8c7b6b]">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-white border border-[#e5e7eb] rounded-sm" />
          <span>Disponible</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-red-50 border border-red-200 rounded-sm" />
          <span>Indisponible</span>
        </div>
      </div>
    </div>
  );
}
