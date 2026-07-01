import Link from "next/link";

export const metadata = {
  title: "Bien-être & Piscine – Domaine des Grottes",
  description: "La piscine du Domaine des Grottes, ouverte sur la nature. Un espace de détente et de contemplation en oliveraie.",
};

export default function BienEtrePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Bien-être</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">
            Un luxe simple au<br />cœur de la nature
          </h1>
        </div>
      </section>

      {/* Piscine */}
      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">La piscine</p>
            <h2 className="section-title mb-4">S&apos;évader dans l&apos;eau et le silence</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              La piscine du Domaine, ouverte sur le paysage naturel, est une invitation à la détente
              et à la contemplation. Entourée d&apos;oliviers et de silence, elle offre un moment
              privilégié pour se ressourcer.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed mb-8">
              L&apos;eau fraîche, la lumière qui joue sur les collines, le chant des oiseaux…
              Ici, le luxe se mesure à l&apos;intensité du calme.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Accès libre pour les résidents", "Transat & parasols", "Serviettes incluses", "Vue sur l'oliveraie"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-[#6b7c4e]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c9935a] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      {/* Sérénité */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="img-placeholder aspect-square rounded-sm" />
            <div className="img-placeholder aspect-square rounded-sm mt-8" />
          </div>
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Détente</p>
            <h2 className="section-title mb-4">Le temps de la contemplation</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              Au Domaine des Grottes, le bien-être n&apos;est pas un programme — c&apos;est un état d&apos;esprit.
              La fraîcheur naturelle des suites troglodytes, le silence de l&apos;oliveraie,
              le murmure du vent… tout est conçu pour vous aider à ralentir.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed">
              Lisez, méditez, regardez le ciel. Redécouvrez le plaisir de ne rien faire dans
              un cadre d&apos;une beauté rare.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 text-center overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-[#2c2416]/70" />
        <div className="relative z-10 text-white max-w-2xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">
            Offrez-vous une pause bien méritée
          </h2>
          <div className="divider" />
          <Link href="/reservation" className="btn-primary inline-block">
            Réserver votre séjour
          </Link>
        </div>
      </section>
    </>
  );
}
