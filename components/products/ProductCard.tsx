"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Zap } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { Stars } from "@/components/products/Stars";
import { WishlistButton } from "@/components/products/WishlistButton";
import { cn, formatPrice } from "@/lib/format";
import type { Product } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  function handleAdd() {
    addItem(product, 1, product.defaultFinish);
    openCart();
    setAdded(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className={cn("flex h-full flex-col gap-gutter-sm", className)}>
      <div className="group relative aspect-square overflow-hidden rounded-card bg-surface-container">
        <div className="absolute left-3 top-3 z-10 flex flex-col items-start gap-1">
          {discount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-gutter-sm py-1 font-label text-label-sm text-on-accent">
              <Zap className="size-3 fill-current" aria-hidden="true" />
              <span>-{discount}%</span>
            </span>
          )}
          {product.isNew && (
            <span className="inline-flex items-center rounded-full bg-primary px-gutter-sm py-1 font-label text-label-sm text-on-primary">
              Nouveau
            </span>
          )}
        </div>

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute right-3 top-3"
        />

        <Link
          href={`/produits/${product.slug}`}
          className="relative block size-full"
          aria-label={`Découvrir ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      </div>

      <div className="flex items-baseline justify-between gap-gutter-sm">
        <Link
          href={`/produits/${product.slug}`}
          className="font-title text-title-md text-on-surface transition-colors hover:text-primary"
        >
          {product.name}
        </Link>
        <span className="whitespace-nowrap font-title text-title-md tabular-nums text-on-surface">
          {formatPrice(product.price)}
        </span>
      </div>

      <p className="font-body text-body-sm text-on-surface-variant">
        {product.subtitle}
      </p>

      <Stars reviews={product.reviews} />

      <footer className="mt-auto pt-1">
        <button
          type="button"
          onClick={handleAdd}
          className={cn(
            "inline-flex items-center justify-center gap-1 rounded-full px-gutter-md py-gutter-xs font-label text-label-md transition-colors",
            product.featured
              ? "bg-primary text-on-primary hover:bg-primary-hover"
              : "border border-outline-strong bg-surface text-on-surface hover:border-primary hover:bg-primary hover:text-on-primary",
          )}
        >
          {added ? (
            <>
              <Check className="size-3.5" aria-hidden="true" />
              Ajouté
            </>
          ) : (
            "Ajouter au panier"
          )}
        </button>
      </footer>
    </article>
  );
}
