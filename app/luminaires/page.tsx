import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/products/ShopCatalog";

export const metadata: Metadata = {
  title: "Tous nos luminaires",
  description:
    "Découvrez tous nos lustres, suspensions, appliques et lampadaires design. Livraison partout au Maroc depuis notre showroom de Casablanca.",
};

function CatalogFallback() {
  return (
    <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="flex flex-col gap-gutter-sm">
          <div className="aspect-square animate-pulse rounded-card bg-surface-container" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-surface-container" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-surface-container" />
        </div>
      ))}
    </div>
  );
}

export default function ShopPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl">
      <div className="flex flex-col gap-gutter-sm">
        <h1 className="text-balance font-headline text-headline-lg text-on-surface">
          Tous nos luminaires — Lustres, Suspensions &amp; Appliques
        </h1>
        <p className="max-w-2xl text-pretty font-body text-body-md text-on-surface-variant">
          Une sélection de pièces design pour chaque pièce de la maison et chaque
          projet architectural. Filtrez par type, prix, finition ou matière, et
          commandez en ligne avec livraison partout au Maroc.
        </p>
      </div>

      <Suspense fallback={<CatalogFallback />}>
        <ShopCatalog />
      </Suspense>
    </main>
  );
}
