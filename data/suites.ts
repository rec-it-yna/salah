export interface Suite {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  ideal: string;
  image: string;
  amenities: string[];
}

export const suites: Suite[] = [
  {
    id: "douce-amande",
    name: "Suite Douce Amande",
    subtitle: "Une parenthèse de douceur au cœur de la nature",
    description:
      "Inspirée par les amandiers qui entourent le domaine, la Suite Douce Amande offre un lieu apaisant, où règnent calme et harmonie.",
    ideal: "une escapade douce et sereine",
    image: "/images/suites/douce-amande.jpg",
    amenities: ["Lit king size", "Salle de bain privée", "Climatisation", "Terrasse privée"],
  },
  {
    id: "eclat-amande",
    name: "Suite Éclat d'Amande",
    subtitle: "L'élégance et la lumière dans un cadre naturel",
    description:
      "Baignée de lumière, la Suite Éclat d'Amande associe charme traditionnel et confort moderne. Ses volumes généreux et son ambiance chaleureuse en font un espace idéal pour se ressourcer. Un subtil équilibre entre authenticité et raffinement.",
    ideal: "un séjour lumineux et confortable",
    image: "/images/suites/eclat-amande.jpg",
    amenities: ["Lit queen size", "Salle de bain privée", "Climatisation", "Vue jardin"],
  },
  {
    id: "olivier-or",
    name: "Suite L'Olivier d'Or",
    subtitle: "Un hommage à l'arbre emblématique de la région",
    description:
      "Symbole de force et de longévité, l'olivier inspire cette suite au caractère unique. Son atmosphère chaleureuse et ses matériaux nobles créent une sensation d'ancrage et de sérénité. Une invitation à ralentir et à savourer chaque instant.",
    ideal: "une expérience authentique et profonde",
    image: "/images/suites/olivier-or.jpg",
    amenities: ["Lit king size", "Salle de bain en pierre", "Climatisation", "Décoration artisanale"],
  },
  {
    id: "les-collines",
    name: "Suite Les Collines",
    subtitle: "Une ouverture sur l'immensité du paysage",
    description:
      "Offrant une vue imprenable sur les collines environnantes, cette suite est une véritable immersion dans la nature. Les jeux de lumière au lever et au coucher du soleil créent une atmosphère magique. Un lieu idéal pour se reconnecter à l'essentiel.",
    ideal: "les amoureux de paysages et de grands espaces",
    image: "/images/suites/les-collines.jpg",
    amenities: ["Vue panoramique", "Salle de bain privée", "Climatisation", "Terrasse vue collines"],
  },
  {
    id: "refuge-pierres",
    name: "Suite Refuge des Pierres",
    subtitle: "Un cocon hors du temps",
    description:
      "Cette suite offre une expérience immersive unique. Le silence, la fraîcheur naturelle et l'architecture troglodyte créent un sentiment de protection et de sérénité. Un véritable refuge pour déconnecter.",
    ideal: "une retraite calme et exclusive",
    image: "/images/suites/refuge-pierres.jpg",
    amenities: ["Architecture troglodyte", "Fraîcheur naturelle", "Climatisation", "Décoration en pierre"],
  },
  {
    id: "horizon-secret",
    name: "Suite Horizon Secret",
    subtitle: "Un luxe discret, entre ciel et terre",
    description:
      "Ouverte sur l'extérieur, la Suite Horizon Secret offre une vue apaisante sur l'infini des paysages. Minimaliste et élégante, elle invite à la contemplation et à la détente. Un espace intime où chaque instant devient précieux.",
    ideal: "un séjour premium et exclusif",
    image: "/images/suites/horizon-secret.jpg",
    amenities: ["Vue horizon", "Lit king size", "Salle de bain luxe", "Espace lounge privé"],
  },
];
