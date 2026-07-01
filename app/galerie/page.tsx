export const metadata = {
  title: "Galerie – Domaine des Grottes",
  description: "Découvrez en images le Domaine des Grottes, ses suites troglodytes, son oliveraie et ses paysages.",
};

const sections = [
  {
    title: "Le Domaine & l'Oliveraie",
    images: Array(6).fill(null).map((_, i) => ({ id: `domaine-${i}`, label: "Le Domaine" })),
  },
  {
    title: "Les Suites",
    images: Array(6).fill(null).map((_, i) => ({ id: `suite-${i}`, label: "Suite" })),
  },
  {
    title: "La Piscine & Extérieurs",
    images: Array(4).fill(null).map((_, i) => ({ id: `piscine-${i}`, label: "Piscine" })),
  },
  {
    title: "Table & Gastronomie",
    images: Array(4).fill(null).map((_, i) => ({ id: `table-${i}`, label: "Restauration" })),
  },
];

export default function GaleriePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Galerie</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">
            Un lieu à découvrir<br />en images
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-14 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">
            Entre grottes, oliviers, lumière naturelle et paysages préservés,
            laissez-vous inspirer par l&apos;atmosphère unique du Domaine des Grottes.
          </p>
        </div>
      </section>

      {/* Galerie par section */}
      {sections.map(({ title, images }) => (
        <section key={title} className="py-12 bg-white first:pt-6">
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

      {/* Note photos */}
      <section className="py-14 bg-[#f5efe6] text-center">
        <p className="text-[#8c7b6b] text-sm italic">
          Les photos du domaine seront affichées ici une fois ajoutées dans le dossier <code className="bg-white px-2 py-0.5 text-xs text-[#6b7c4e]">/public/images/</code>
        </p>
      </section>
    </>
  );
}
