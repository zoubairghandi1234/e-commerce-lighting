import type { Metadata } from "next";
import { CategoryListing } from "@/components/products/CategoryListing";

export const metadata: Metadata = {
  title: "Lustres design",
  description:
    "Lustres sculpturaux et chandeliers contemporains pour salons, halls et hôtellerie. Showroom à Casablanca, livraison partout au Maroc.",
};

export default function LustresPage() {
  return <CategoryListing slug="lustres" />;
}
