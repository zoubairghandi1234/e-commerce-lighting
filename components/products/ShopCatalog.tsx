"use client";

import { useSearchParams } from "next/navigation";
import { ProductExplorer } from "@/components/products/ProductExplorer";
import { products } from "@/data/products";
import type { CategorySlug } from "@/types/catalog";

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const promo = searchParams.get("promo") === "1";
  const newOnly = searchParams.get("tri") === "nouveautes";
  const categoryParam = searchParams.get("categorie");
  const initialCategory = (
    ["lustres", "suspensions", "appliques-murales", "lampes-lampadaires"] as CategorySlug[]
  ).includes(categoryParam as CategorySlug)
    ? (categoryParam as CategorySlug)
    : "all";

  return (
    <ProductExplorer
      key={`${query}-${promo ? "promo" : "all"}-${newOnly ? "new" : "selection"}-${initialCategory}`}
      products={products}
      initialQuery={query}
      initialPromo={promo}
      initialCategory={initialCategory}
      initialSort={newOnly ? "nouveautes" : "selection"}
      showSearch
      showType
      showCategoryPills
      priorities={4}
    />
  );
}
