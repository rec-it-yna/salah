import Link from "next/link";
import { Mountain, Bike, Bird, Flower2, Sunset, Waves, TreePine, Sun } from "lucide-react";

export const metadata = {
  title: "Expériences – Domaine des Grottes",
  description: "Randonnées, VTT, ornithologie, flore locale… Vivez des expériences authentiques au Domaine des Grottes, Latrach.",
};

const activites = [
  {
    icon: Mountain,
    title: "Randonnées autour des grottes",
    desc: "Explorez les sentiers qui serpentent autour du domaine et de ses environs. Les reliefs variés offrent des panoramas exceptionnels sur la campagne tunisienne. Différents niveaux de difficulté disponibles pour tous les marcheurs.",
    duration: "1h à 3h",
  },
  {
    icon: Bike,
    title: "Location de VTT",
    desc: "Partez à la découverte des pistes et chemins de terre qui entourent le domaine. Les VTT sont disponibles sur réservation auprès de l'équipe. Une façon active et ludique d'explorer la région.",
    duration: "Demi-journée ou journée",
  },
  {
    icon: Bird,
    title: "Observation des oiseaux migrateurs",
    desc: "Le lac naturel voisin est un sanctuaire pour de nombreuses espèces d'oiseaux migrateurs. Hérons, flamants roses et autres espèces rares font régulièrement escale dans cette zone protégée. Un spectacle naturel inoubliable.",
    duration: "À l'aube ou au crépuscule",
  },
  {
    icon: Flower2,
    title: "Découverte de la flore locale",
    desc: "Guidé par notre équipe, partez à la rencontre des plantes aromatiques et médicinales qui poussent sur le domaine et ses alentours. Lavande sauvage, romarin, thym… la Méditerranée en bouquet.",
    duration: "2h",
  },
  {
    icon: Sunset,
    title: "Moments de détente face aux paysages",
    desc: "Installez-vous sur la terrasse ou dans l'oliveraie et laissez le temps s'étirer. Observer la lumière changer au fil des heures, sentir le vent dans les oliviers — c'est aussi cela, vivre le Domaine.",
    duration: "À tout moment",
  },
  {
    icon: Waves,
    title: "Baignade & détente à la piscine",
    desc: "La piscine du Domaine, ouverte sur les paysages naturels, est un espace de délassement privilégié. Entourée d'oliviers, elle invite à la contemplation et à la détente absolue.",
    duration: "Accès libre pour les résidents",
  },
  {
    icon: TreePine,
    title: "Promenade dans l'oliveraie",
    desc: "Flânez sous les oliviers centenaires de notre oliveraie de 5 hectares. L'ombre fraîche, le parfum de la terre et le murmure des feuilles créent une atmosphère de sérénité incomparable.",
    duration: "Libre",
  },
  {
    icon: Sun,
    title: "Coucher de soleil panoramique",
    desc: "Chaque soir, le ciel de Latrach offre un spectacle unique. Depuis les hauteurs du domaine, regardez le soleil se coucher sur les collines et l'horizon se parer d'or et de rose.",
    duration: "Chaque soir",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="img-placeholder absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 text-white">
          <p className="text-[#c9935a] text-xs tracking-[0.3em] uppercase mb-3">Activités</p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-light">
            Vivre plus qu&apos;un séjour
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="divider" />
          <p className="text-[#8c7b6b] text-lg leading-relaxed">
            Le Domaine des Grottes vous propose une immersion complète dans la nature et la culture locale.
            Chaque expérience est pensée pour créer des souvenirs authentiques et durables.
          </p>
        </div>
      </section>

      {/* Activités */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {activites.map(({ icon: Icon, title, desc, duration }) => (
            <div key={title} className="flex gap-6 p-8 bg-[#faf7f2] hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#6b7c4e]/10 rounded-full flex items-center justify-center shrink-0">
                <Icon size={24} className="text-[#6b7c4e]" />
              </div>
              <div>
                <h3 className="font-['Playfair_Display'] text-xl mb-2">{title}</h3>
                <p className="text-[#8c7b6b] text-sm leading-relaxed mb-3">{desc}</p>
                <span className="text-xs text-[#c9935a] uppercase tracking-wide">⏱ {duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-20 bg-[#6b7c4e] text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-['Playfair_Display'] text-4xl font-light mb-4">
            Des souvenirs authentiques et durables
          </h2>
          <div className="divider" />
          <p className="text-white/75 mb-8">
            Chaque expérience est pensée pour vous faire découvrir la Tunisie autrement,
            dans le respect de la nature et des traditions locales.
          </p>
          <Link href="/reservation" className="btn-primary inline-block">
            Réserver votre séjour
          </Link>
        </div>
      </section>
    </>
  );
}
