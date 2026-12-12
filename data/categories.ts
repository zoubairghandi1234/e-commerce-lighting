import type { Category, CategorySlug } from "@/types/catalog";

export const categories: Category[] = [
  {
    slug: "lustres",
    name: "Lustres",
    shortName: "Lustres",
    href: "/lustres",
    title: "Lustres",
    intro:
      "Lustres sculpturaux et chandeliers contemporains pour salons de réception, halls et hôtellerie. Showroom à Casablanca, livraison partout au Maroc.",
    image: "/images/category/lustres.jpg",
  },
  {
    slug: "suspensions",
    name: "Suspensions",
    shortName: "Suspensions",
    href: "/suspensions",
    title: "Suspensions Design",
    intro:
      "Suspensions design en laiton, verre et matières naturelles pour habiller vos îlots, tables et entrées. Des pièces choisies pour leur présence et la qualité de leur lumière.",
    image: "/images/category/suspensions.png",
  },
  {
    slug: "appliques-murales",
    name: "Appliques murales",
    shortName: "Appliques",
    href: "/appliques-murales",
    title: "Appliques murales",
    intro:
      "Appliques murales intérieures et extérieures pour souligner une architecture, éclairer un couloir ou créer une ambiance feutrée dans la chambre. Finitions laiton, albâtre et aluminium.",
    image: "/images/category/appliques.png",
  },
  {
    slug: "lampes-lampadaires",
    name: "Lampes & Lampadaires",
    shortName: "Lampes & Lampadaires",
    href: "/lampes-lampadaires",
    title: "Lampes à poser & Lampadaires",
    intro:
      "Lampes à poser, lampes de table et lampadaires pour compléter votre décoration avec une lumière douce et une silhouette forte. Pièces disponibles au showroom de Casablanca.",
    image: "/images/category/lampadaires.png",
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((category) => [category.slug, category]),
) as Record<CategorySlug, Category>;

export const categoryLabels: Record<CategorySlug, string> = {
  lustres: "Lustres",
  suspensions: "Suspensions",
  "appliques-murales": "Appliques murales",
  "lampes-lampadaires": "Lampes & Lampadaires",
};

export interface HomeCategory {
  name: string;
  href: string;
  image: string;
  filter: (product: { category: CategorySlug; rooms: string[]; slug: string }) => boolean;
}

export const homeCategories: HomeCategory[] = [
  {
    name: "Lustres",
    href: "/lustres",
    image: "/images/category/lustres.jpg",
    filter: (product) => product.category === "lustres",
  },
  {
    name: "Suspensions",
    href: "/suspensions",
    image: "/images/category/suspensions.png",
    filter: (product) => product.category === "suspensions",
  },
  {
    name: "Appliques murales",
    href: "/appliques-murales",
    image: "/images/category/appliques.png",
    filter: (product) => product.category === "appliques-murales",
  },
  {
    name: "Lampadaires",
    href: "/lampes-lampadaires",
    image: "/images/category/lampadaires.png",
    filter: (product) =>
      product.category === "lampes-lampadaires" && product.slug.includes("lampadaire"),
  },
  {
    name: "Lampes de table",
    href: "/lampes-lampadaires",
    image: "/images/category/lampes-table.jpg",
    filter: (product) =>
      product.category === "lampes-lampadaires" && !product.slug.includes("lampadaire"),
  },
  {
    name: "Éclairage extérieur",
    href: "/appliques-murales",
    image: "/images/category/eclairage-exterieur.jpg",
    filter: (product) => product.rooms.includes("Extérieur"),
  },
];
