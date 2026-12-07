export interface Appartement {
  id: string;
  name: string;
  type: string;
  capacity: number;
  subtitle: string;
  description: string;
  ideal: string;
  image: string;
  amenities: string[];
}

export const appartements: Appartement[] = [
  {
    id: "picholine",
    name: "Picholine",
    type: "S+1",
    capacity: 2,
    subtitle: "Cocon intime pour deux",
    description:
      "Nommé d'après l'olive fine et délicate, le Picholine est un appartement d'hôtes S+1 conçu pour les couples en quête d'intimité et de sérénité. Entrée indépendante, salon chaleureux, cuisine entièrement équipée et terrasse privée ouverte sur l'oliveraie. Un chez-soi à part entière, loin du tumulte.",
    ideal: "Couples, escapade romantique, week-end au calme",
    image: "/images/appartements/picholine.jpg",
    amenities: ["Cuisine équipée", "Salon privé", "Salle de bain privée", "Climatisation", "Wi-Fi", "Terrasse privée", "Accès piscine exclusive", "Linge de maison fourni"],
  },
  {
    id: "chemlali",
    name: "Chemlali",
    type: "S+2",
    capacity: 4,
    subtitle: "Espace et générosité pour toute la famille",
    description:
      "Inspiré de la plus emblématique variété d'olive de Tunisie, le Chemlali est un spacieux appartement d'hôtes S+2, généreux en volumes et en lumière naturelle. Deux chambres, un vaste salon, une cuisine entièrement équipée et une terrasse panoramique sur l'oliveraie. L'espace et le confort d'une maison privée, avec l'accueil d'une maison d'hôtes.",
    ideal: "Familles avec enfants, groupes d'amis, séjour prolongé",
    image: "/images/appartements/chemlali.jpg",
    amenities: ["Cuisine équipée", "2 chambres séparées", "Grand salon convivial", "Salle de bain privée", "Climatisation", "Wi-Fi", "Terrasse vue oliveraie", "Accès piscine exclusive", "Linge de maison fourni"],
  },
  {
    id: "chetoui",
    name: "Chetoui",
    type: "S+2",
    capacity: 4,
    subtitle: "Élégance et vue panoramique sur les collines",
    description:
      "Le Chetoui est un appartement d'hôtes S+2 d'une élégance raffinée, baigné de lumière et ouvert sur les collines de Latrach. Deux chambres, lignes épurées, terrasse panoramique — chaque détail est pensé pour offrir un séjour d'exception. L'intimité d'un appartement privé, avec le soin et l'attention d'une maison d'hôtes de caractère.",
    ideal: "Couples, familles, amateurs de beau cadre et de tranquillité",
    image: "/images/appartements/chetoui.jpg",
    amenities: ["Cuisine équipée", "2 chambres raffinées", "Salon élégant", "Salle de bain privée", "Climatisation", "Wi-Fi", "Terrasse panoramique collines", "Accès piscine exclusive", "Linge de maison fourni"],
  },
];
