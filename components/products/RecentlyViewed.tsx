"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";
import { RECENT_STORAGE_KEY } from "@/lib/cart";
import type { Product } from "@/types/catalog";

export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const [items, setItems] = useState<Product[]>([]);

  // Recently viewed is device-local: load it after mount to keep SSR output stable.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let stored: string[] = [];
    try {
      const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          stored = parsed.filter((value): value is string => typeof value === "string");
        }
      }
    } catch {
      stored = [];
    }

    const previous = stored.filter((slug) => slug !== currentSlug);
    const resolved = previous
      .map((slug) => products.find((product) => product.slug === slug))
      .filter((product): product is Product => Boolean(product))
      .slice(0, 4);

    setItems(resolved);

    const next = [currentSlug, ...previous].slice(0, 8);
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Recently viewed is a convenience only; it can be ignored if storage is unavailable.
    }
  }, [currentSlug]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-page-margin pb-section">
      <h2 className="mb-gutter-lg font-headline text-headline-md text-on-surface">
        Récemment consultés
      </h2>
      <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-gutter-lg h-0.5 w-full overflow-hidden rounded-full bg-outline">
        <div className="h-full w-1/3 rounded-full bg-on-surface" />
      </div>
    </section>
  );
}
