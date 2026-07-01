import Link from "next/link";

export const metadata = {
  title: "Le Domaine – Domaine des Grottes",
  description: "Découvrez le Domaine des Grottes, lieu d'exception creusé dans la roche, entouré d'une oliveraie de 5 hectares à Latrach, Hammamet.",
};

export default function DomainePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Le Domaine</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">
            Un lieu unique<br />entre pierre et nature
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed mb-6">
            Le Domaine des Grottes est un lieu d&apos;exception, creusé dans la roche et entouré d&apos;une
            oliveraie de 5 hectares.
          </p>
          <p className="text-[#8c7b6b] text-lg leading-relaxed">
            Pensé dans le respect de son environnement, il allie authenticité et confort pour offrir
            une expérience immersive et apaisante.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">L&apos;architecture</p>
            <h2 className="section-title mb-4">Les grottes troglodytes</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              Taillées dans la roche, nos suites bénéficient d&apos;une fraîcheur naturelle été comme hiver.
              L&apos;architecture troglodyte, héritée de siècles de savoir-faire local, crée des espaces
              uniques où la pierre et la lumière dialoguent avec grâce.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed">
              Chaque recoin révèle l&apos;authenticité d&apos;un habitat hors du commun, préservé et sublimé
              pour votre confort.
            </p>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      <section className="bg-[#f5efe6]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div className="img-placeholder aspect-[4/3] rounded-sm md:order-last" />
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">L&apos;oliveraie</p>
            <h2 className="section-title mb-4">5 hectares de nature préservée</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              Entouré d&apos;une oliveraie centenaire, le Domaine offre un cadre de sérénité absolue.
              Les oliviers, gardiens silencieux du temps, créent une ombre douce et parfumée
              tout au long de l&apos;année.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed">
              Se promener parmi ces arbres millénaires, c&apos;est se connecter à une histoire
              ancienne et à l&apos;essence même de la Méditerranée.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9935a] text-xs tracking-[0.25em] uppercase mb-4">Environnement</p>
            <h2 className="section-title mb-4">Un écrin de biodiversité</h2>
            <div className="divider-left" />
            <p className="text-[#8c7b6b] leading-relaxed mb-4">
              À proximité du Domaine, un lac naturel reconnu pour sa richesse écologique abrite
              une biodiversité remarquable, entre fleurs sauvages et oiseaux migrateurs.
            </p>
            <p className="text-[#8c7b6b] leading-relaxed">
              Ce cadre unique fait du Domaine un véritable refuge pour les amoureux de nature,
              où chaque saison révèle de nouvelles merveilles.
            </p>
          </div>
          <div className="img-placeholder aspect-[4/3] rounded-sm" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#6b7c4e] text-white text-center">
        <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">
          Vivez l&apos;expérience du Domaine
        </h2>
        <div className="divider" />
        <Link href="/reservation" className="btn-primary inline-block">
          Réserver votre séjour
        </Link>
      </section>
    </>
  );
}
