"use client";

import { useLang } from "@/lib/LanguageContext";

export default function GaleriePage() {
  const { t } = useLang();
  const g = t.galerie;

  const sections = g.sections.map((title, si) => ({
    title,
    images: Array(si < 2 ? 6 : 4).fill(null).map((_, i) => ({ id: `${si}-${i}`, label: title })),
  }));

  return (
    <>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">{g.tag}</p>
          <h1 className="font-['Playfair_Display'] text-3xl md:text-5xl lg:text-6xl font-light" style={{ whiteSpace: "pre-line" }}>
            {g.title}
          </h1>
        </div>
      </section>

      <section className="py-14 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">{g.introText}</p>
        </div>
      </section>

      {sections.map(({ title, images }) => (
        <section key={title} className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-['Playfair_Display'] text-2xl mb-2">{title}</h2>
            <div className="divider-left mb-8" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {images.map((img, i) => (
                <div
                  key={img.id}
                  className={`img-placeholder rounded-sm ${i === 0 ? "aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}
                >
                  <span className="text-sm opacity-40 italic">{img.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-14 bg-[#f5efe6] text-center">
        <p className="text-[#8c7b6b] text-sm italic">
          {g.placeholderNote}{" "}
          <code className="bg-white px-2 py-0.5 text-xs text-[#6b7c4e]">/public/images/</code>
        </p>
      </section>
    </>
  );
}

