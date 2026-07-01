import Link from "next/link";
import { Coffee, UtensilsCrossed, Heart } from "lucide-react";

export const metadata = {
  title: "Restauration – Domaine des Grottes",
  description: "Petit-déjeuner complet et dîners sur demande avec produits locaux et cuisine tunisienne traditionnelle au Domaine des Grottes.",
};

export default function RestaurationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Table</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">
            Saveurs locales<br />et convivialité
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">
            Des moments simples, partagés dans une atmosphère chaleureuse et authentique.
            À table, le Domaine perpétue les traditions culinaires tunisiennes avec générosité.
          </p>
        </div>
      </section>

      {/* Petit-déjeuner */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
          <div>
            <div className="w-12 h-12 bg-[#f5efe6] rounded-full flex items-center justify-center mb-5">
              <Coffee size={22} className="text-[#c9935a]" />
            </div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Chaque matin</p>
            <h2 className="section-title mb-4">Le petit-déjeuner du Domaine</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-6">
              Chaque matin, profitez d&apos;un petit-déjeuner complet, préparé avec soin.
              Produits frais, confitures maison, pain traditionnel, huile d&apos;olive de l&apos;oliveraie…
              un début de journée comme on l&apos;aime.
            </p>
            <ul className="space-y-2">
              {["Pain et viennoiseries maison", "Confitures et miel local", "Huile d'olive du domaine", "Jus de fruits frais", "Café, thé, tisanes", "Fromages locaux"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#6b7c4e]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c9935a]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dîner */}
      <section className="py-20 bg-[#f5efe6]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-5">
              <UtensilsCrossed size={22} className="text-[#c9935a]" />
            </div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Sur demande</p>
            <h2 className="section-title mb-4">Dîners tunisiens traditionnels</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              Sur demande, nous organisons des dîners mettant à l&apos;honneur les produits locaux
              et la cuisine traditionnelle tunisienne.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed mb-6">
              Couscous aux légumes du jardin, tajine maison, brik croustillant, méchouia parfumée…
              chaque plat raconte une histoire, celle d&apos;une cuisine généreuse et authentique.
            </p>
            <div className="flex items-start gap-3 bg-white p-4 text-sm text-[#6b7c4e]">
              <Heart size={16} className="text-[#c9935a] mt-0.5 shrink-0" />
              <span>Réservation requise 24h à l&apos;avance — contactez-nous pour organiser votre dîner</span>
            </div>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      {/* Ambiance */}
      <section className="py-16 bg-[#2c2416] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Ambiance</p>
          <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">
            "Des moments simples, partagés dans<br />une atmosphère chaleureuse"
          </h2>
          <div className="divider" />
          <Link href="/contact" className="btn-outline inline-block">
            Réserver un dîner
          </Link>
        </div>
      </section>
    </>
  );
}
