import type { Metadata } from "next";
import { CategoryListing } from "@/components/products/CategoryListing";

export const metadata: Metadata = {
  title: "Lampes & lampadaires",
  description:
    "Lampes à poser, lampes de table et lampadaires design pour salons, chambres et bureaux. Showroom à Casablanca, livraison partout au Maroc.",
};

export default function LampesPage() {
  return <CategoryListing slug="lampes-lampadaires" />;
}
