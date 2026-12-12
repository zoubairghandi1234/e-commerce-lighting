"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn, formatPrice } from "@/lib/format";
import type { Product } from "@/types/catalog";

const finishColors: Record<string, string> = {
  "Laiton doré": "#d9b45b",
  "Noir mat": "#151515",
  "Blanc chaud": "#f1e8da",
  Bronze: "#a45e2a",
  "Vert forêt": "#0b4f32",
  "Albâtre & laiton": "#eadcc3",
  "Albâtre & noir mat": "#d9cbaf",
  "Travertin & lin": "#cdbb9a",
  "Travertin & noir": "#bfa88a",
  "Verre ambré": "#c67b2e",
  "Verre fumé": "#6b6b6b",
  "Bronze & marbre": "#a45e2a",
  "Noir mat & marbre": "#1f1f1f",
  "Noir mat & or": "#1a1a1a",
  "Blanc mat & or": "#ede8dd",
  Anthracite: "#3a3f44",
  "Noir & laiton": "#1a1a1a",
  Doré: "#d4af37",
  "Noyer & noir": "#5a3a28",
  "Chêne & laiton": "#b08a5a",
  "Rotin naturel": "#c9a36a",
  "Rotin teinté": "#8c6239",
  "Laiton & opale": "#d9b45b",
  "Noir & opale": "#222222",
  "Aluminium noir": "#2b2b2b",
  "Blanc mat": "#f2f2f2",
  "Terrazzo & blanc": "#d8d3c8",
  "Terrazzo & noir": "#2a2a2a",
  "Laiton & lin": "#d9c9a5",
  "Noir & lin": "#262626",
  Blanc: "#f4f4f4",
  "Laiton brossé": "#c7a55b",
  "Argent brossé": "#c5c7c8",
};

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const router = useRouter();
  const [finish, setFinish] = useState(product.defaultFinish);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  function addToCart(thenCheckout = false) {
    addItem(product, quantity, finish);
    if (thenCheckout) {
      router.push("/commande");
      return;
    }
    openCart();
    setAdded(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-sm border-b border-outline pb-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="font-title text-title-sm text-on-surface">
            Choisir une finition
          </span>
          <span className="font-label text-label-md text-primary">{finish}</span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md">
          {product.finishes.map((option) => {
            const selected = finish === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFinish(option)}
                aria-label={`Finition ${option}`}
                aria-pressed={selected}
                title={option}
                className={cn(
                  "size-9 rounded-full transition-transform hover:scale-105",
                  selected
                    ? "border-2 border-primary ring-2 ring-primary ring-offset-2"
                    : "border border-outline-strong",
                )}
                style={{ backgroundColor: finishColors[option] ?? "#d1d5db" }}
              />
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-lg">
        <div className="inline-flex items-center rounded-full border border-outline bg-surface-container px-gutter-sm py-1">
          <button
            type="button"
            aria-label="Diminuer la quantité"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            disabled={quantity <= 1}
            className="flex size-8 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="size-4" />
          </button>
          <span
            className="w-10 text-center font-title text-title-md tabular-nums text-on-surface"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Augmenter la quantité"
            onClick={() =>
              setQuantity((current) => Math.min(product.stock, current + 1))
            }
            disabled={quantity >= product.stock}
            className="flex size-8 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <p className="font-body text-body-sm text-on-surface">
          <span className="font-semibold text-warning">
            {product.stock <= 8
              ? `Plus que ${product.stock} pièces`
              : "En stock — expédition sous 24h"}
          </span>{" "}
          à Casablanca
        </p>
      </div>

      <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
        <button
          type="button"
          onClick={() => addToCart(true)}
          className="inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
        >
          Acheter maintenant
        </button>
        <button
          type="button"
          onClick={() => addToCart(false)}
          className="inline-flex items-center justify-center gap-1 rounded-full border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors hover:bg-primary hover:text-on-primary"
        >
          {added ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              Ajouté au panier
            </>
          ) : (
            "Ajouter au panier"
          )}
        </button>
      </div>

      <p className="font-body text-body-sm text-on-surface-variant">
        Total sélection :{" "}
        <span className="font-semibold tabular-nums text-on-surface">
          {formatPrice(product.price * quantity)}
        </span>{" "}
        · ou 4× {formatPrice(Math.round((product.price * quantity) / 4))} sans frais
      </p>
    </div>
  );
}
