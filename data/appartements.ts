export interface Appartement {
  id: string;
  name: string;
  type: string;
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
    subtitle: "Un appartement intime et chaleureux",
    description:
      "Picholine, notre appartement S+1, intime et chaleureux. Nommé d'après l'olive fine et délicate, il offre un cocon douillet ouvert sur la piscine et l'oliveraie. Parfait pour un couple en quête de sérénité.",
    ideal: "un couple en quête de calme et d'authenticité",
    image: "/images/appartements/picholine.jpg",
    amenities: ["Cuisine équipée", "Salon confortable", "Salle de bain privée", "Climatisation", "Accès piscine", "Terrasse"],
  },
  {
    id: "chemlali",
    name: "Chemlali",
    type: "S+2",
    subtitle: "La plus célèbre variété d'olive du pays",
    description:
      "Chemlali, un spacieux S+2 inspiré de la plus célèbre variété d'olive de Tunisie. Généreux en volumes et en lumière, il accueille familles et groupes d'amis dans un cadre authentique ouvert sur la nature et la piscine.",
    ideal: "les familles et les groupes d'amis",
    image: "/images/appartements/chemlali.jpg",
    amenities: ["Cuisine équipée", "Salon spacieux", "2 chambres", "Salle de bain privée", "Climatisation", "Accès piscine", "Terrasse vue oliveraie"],
  },
  {
    id: "chetoui",
    name: "Chetoui",
    type: "S+2",
    subtitle: "Baigné de lumière et de douceur",
    description:
      "Chetoui, un élégant S+2 baigné de lumière et de douceur. Son ambiance raffinée, ses lignes épurées et sa vue sur les collines en font un havre d'élégance et de sérénité pour des séjours inoubliables.",
    ideal: "un séjour élégant avec vue sur les collines",
    image: "/images/appartements/chetoui.jpg",
    amenities: ["Cuisine équipée", "Salon élégant", "2 chambres", "Salle de bain privée", "Climatisation", "Vue collines", "Accès piscine", "Terrasse panoramique"],
  },
];
