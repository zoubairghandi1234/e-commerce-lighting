import type { Metadata } from "next";
import { CategoryListing } from "@/components/products/CategoryListing";

export const metadata: Metadata = {
  title: "Appliques murales",
  description:
    "Appliques murales intérieures et extérieures en laiton, albâtre et aluminium. Éclairage design pour chambres, couloirs et façades au Maroc.",
};

export default function AppliquesPage() {
  return <CategoryListing slug="appliques-murales" />;
}
