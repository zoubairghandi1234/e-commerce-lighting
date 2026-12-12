"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Heart,
  MapPin,
  PackageCheck,
  Phone,
  ShoppingBag,
  User,
} from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { useWishlist } from "@/components/products/WishlistProvider";
import { ORDER_STORAGE_KEY } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { products } from "@/data/products";
import type { StoredOrder } from "@/types/catalog";

export function AccountContent() {
  const { favorites, ready } = useWishlist();
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [orderLoaded, setOrderLoaded] = useState(false);

  // Reading the order after mount avoids a server/client hydration mismatch.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredOrder;
        if (parsed && typeof parsed.reference === "string") {
          setOrder(parsed);
        }
      }
    } catch {
      // No stored order: the empty state below is shown.
    } finally {
      setOrderLoaded(true);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id),
  );

  return (
    <div className="flex flex-col gap-gutter-xl">
      <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">
        <article className="flex flex-col gap-gutter-md rounded-card border border-outline bg-surface p-gutter-lg lg:col-span-7">
          <div className="flex items-center gap-gutter-sm">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary-container text-primary">
              <User className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Bonjour{order ? `, ${order.customerName.split(" ")[0]}` : ""}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Votre espace client Coral Bay Lighting
              </p>
            </div>
          </div>

          <div className="rounded-input bg-surface-container p-gutter-md">
            <h3 className="font-title text-title-sm text-on-surface">
              Suivi de commande
            </h3>
            {!orderLoaded ? (
              <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                Chargement de vos commandes…
              </p>
            ) : order ? (
              <div className="mt-gutter-sm flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface-variant">
                  <PackageCheck className="size-5 text-primary" aria-hidden="true" />
                  <span>
                    Commande{" "}
                    <span className="font-mono text-mono-md text-on-surface">
                      {order.reference}
                    </span>{" "}
                    — {order.itemCount} article{order.itemCount > 1 ? "s" : ""} •{" "}
                    {formatPrice(order.total)}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Statut :{" "}
                  <span className="font-semibold text-primary">
                    En préparation au showroom de Casablanca
                  </span>
                  . Un conseiller vous contacte pour la livraison.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex w-fit items-center gap-1 font-label text-label-md text-primary hover:underline"
                >
                  Une question sur cette commande ?
                </Link>
              </div>
            ) : (
              <div className="mt-gutter-sm flex flex-col gap-gutter-sm">
                <p className="font-body text-body-sm text-on-surface-variant">
                  Aucune commande enregistrée sur cet appareil. Vos commandes
                  apparaîtront ici après validation du paiement.
                </p>
                <Link
                  href="/luminaires"
                  className="inline-flex w-fit items-center gap-1 rounded-full bg-primary px-gutter-md py-2 font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
                >
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  Découvrir nos luminaires
                </Link>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-sm text-on-surface">
              Mes coordonnées
            </h3>
            <p className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              142 Boulevard d&apos;Anfa, Quartier Racine, Casablanca 20050
            </p>
            <a
              href="tel:+212522394810"
              className="flex items-center gap-2 font-body text-body-sm font-semibold tabular-nums text-primary"
            >
              <Phone className="size-4" aria-hidden="true" />
              +212 522 39 48 10
            </a>
            <p className="font-body text-body-sm text-on-surface-variant">
              Showroom ouvert du lundi au samedi, 9h30 – 19h30.
            </p>
          </div>
        </article>

        <aside className="flex flex-col gap-gutter-md rounded-card border border-outline bg-primary-container p-gutter-lg lg:col-span-5">
          <span className="flex size-10 items-center justify-center rounded-full bg-surface text-primary">
            <Heart className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-headline text-headline-md text-on-primary-container">
              Mes favoris
            </h2>
            <p className="font-body text-body-sm text-on-primary-container">
              {ready
                ? `${favorites.length} pièce${favorites.length > 1 ? "s" : ""} enregistrée${
                    favorites.length > 1 ? "s" : ""
                  } sur cet appareil.`
                : "Chargement de vos favoris…"}
            </p>
          </div>
          <Link
            href="/luminaires"
            className="mt-auto inline-flex w-fit items-center justify-center rounded-full bg-primary px-gutter-lg py-2 font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
          >
            Compléter ma sélection
          </Link>
        </aside>
      </section>

      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">
            Vos pièces favorites
          </h2>
          <span className="font-mono text-mono-md text-on-surface-variant">
            {favorites.length} / {products.length}
          </span>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-gutter-md rounded-card border border-outline bg-surface-container px-gutter-lg py-section text-center">
            <Heart className="size-8 text-on-surface-variant" aria-hidden="true" />
            <div>
              <p className="font-title text-title-lg text-on-surface">
                Votre liste de favoris est vide
              </p>
              <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                Cliquez sur le cœur d&apos;un luminaire pour le retrouver ici.
              </p>
            </div>
            <Link
              href="/luminaires"
              className="inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-2 font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
            >
              Parcourir le catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
