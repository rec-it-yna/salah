import Link from "next/link";
import { suites } from "@/data/suites";
import SuiteCard from "@/components/SuiteCard";

export const metadata = {
  title: "Les Suites – Domaine des Grottes",
  description: "6 suites troglodytes entre charme et confort. Découvrez nos hébergements uniques à Latrach, Hammamet.",
};

export default function SuitesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Hébergement</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">
            6 suites troglodytes,<br />entre charme et confort
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">
            Chaque suite du Domaine des Grottes a été conçue pour préserver l&apos;âme du lieu
            tout en offrant le confort essentiel à un séjour moderne.
            Nos suites climatisées offrent une atmosphère intime et reposante.
          </p>
        </div>
      </section>

      {/* Suites grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suites.map((suite) => (
              <SuiteCard key={suite.id} suite={suite} showFull />
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-14 bg-[#f5efe6]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="font-['Playfair_Display'] text-2xl mb-4">Toutes nos suites comprennent</h3>
          <div className="divider" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {["Lit confortable", "Salle de bain privée", "Climatisation", "Décoration nature",
              "Fraîcheur naturelle", "Petit-déjeuner inclus", "Wi-Fi", "Serviettes & linge"].map((item) => (
              <div key={item} className="bg-white p-4 text-sm text-[#6b7c4e] text-center shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#2c2416] text-white text-center">
        <h2 className="font-['Playfair_Display'] text-3xl font-light mb-4">
          Réservez votre suite
        </h2>
        <div className="divider" />
        <Link href="/reservation" className="btn-primary inline-block">
          Vérifier les disponibilités
        </Link>
      </section>
    </>
  );
}
