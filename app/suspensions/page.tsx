import type { Metadata } from "next";
import { CategoryListing } from "@/components/products/CategoryListing";

export const metadata: Metadata = {
  title: "Suspensions design",
  description:
    "Suspensions design en laiton, verre et matières naturelles pour cuisines, salles à manger et halls. Livraison partout au Maroc.",
};

export default function SuspensionsPage() {
  return <CategoryListing slug="suspensions" />;
}
