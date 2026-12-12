export interface ShowroomImage {
  src: string;
  alt: string;
  caption: string;
  featured?: boolean;
}

export const showroomGallery: ShowroomImage[] = [
  {
    src: "/images/site/showroom.jpg",
    alt: "Lustres en laiton suspendus dans un espace d'exposition aux murs clairs",
    caption: "Lustres et suspensions en laiton",
    featured: true,
  },
  {
    src: "/images/site/atelier.jpg",
    alt: "Mur d'exposition avec suspensions, lampes à poser et étagères en bois",
    caption: "Collections en exposition",
  },
  {
    src: "/images/site/hero-salon.jpg",
    alt: "Lustre linéaire à globes opalins au-dessus d'un salon",
    caption: "Lustre linéaire, inspiration salon",
  },
  {
    src: "/images/products/real/applique-murale-orb-ambiance-1.webp",
    alt: "Applique murale orbe allumée sur un mur de salon",
    caption: "Appliques murales",
  },
  {
    src: "/images/products/real/suspension-sculpturale-laiton-ambiance-1.webp",
    alt: "Suspension sculpturale en laiton allumée dans un intérieur",
    caption: "Suspension sculpturale",
  },
];

export const showroomInfo = {
  city: "Casablanca, Maroc",
  phoneLabel: "06 03 04 81 44",
  phoneHref: "tel:+212603048144",
  whatsappHref: "https://wa.me/212603048144",
  availability: "Contactez-nous pour organiser votre visite.",
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=Coral+Bay+Lighting+Casablanca",
};
