"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    totals,
    promo,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    applyPromo,
    clearPromo,
  } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  function submitPromo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = applyPromo(promoInput);
    setPromoFeedback(result);
    if (result.ok) setPromoInput("");
  }

  function continueShopping() {
    closeCart();
    if (pathname === "/panier") {
      router.push("/");
    }
  }

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <button
        type="button"
        className="drawer-scrim absolute inset-0 bg-on-surface/40"
        aria-label="Fermer le panier"
        onClick={closeCart}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-outline bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-outline px-gutter-lg py-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag className="size-6 text-primary" aria-hidden="true" />
            <h1
              id="cart-drawer-title"
              className="font-headline text-headline-md text-on-surface"
            >
              Votre Panier ({totals.itemCount})
            </h1>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Fermer le panier"
            className="flex size-9 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex items-center gap-gutter-sm border-b border-outline bg-primary-container px-gutter-lg py-gutter-sm">
          <Truck className="size-5 text-on-primary-container" aria-hidden="true" />
          <span className="font-label text-label-md text-on-primary-container">
            Livraison offerte à Casablanca et partout au Maroc !
          </span>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-gutter-md px-gutter-lg py-section text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-surface-container">
              <ShoppingBag className="size-7 text-on-surface-variant" />
            </span>
            <div>
              <p className="font-title text-title-lg text-on-surface">
                Votre panier est vide
              </p>
              <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                Explorez notre collection de luminaires et trouvez la pièce qui
                éclairera votre intérieur.
              </p>
            </div>
            <Link
              href="/luminaires"
              onClick={closeCart}
              className="inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
            >
              Découvrir nos luminaires
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-outline overflow-y-auto px-gutter-lg py-gutter-md">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.finish}`}
                  className="flex items-start gap-gutter-md py-gutter-md"
                >
                  <Link
                    href={`/produits/${item.slug}`}
                    onClick={closeCart}
                    className="size-20 shrink-0 overflow-hidden rounded-card bg-surface-container"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={160}
                      height={160}
                      className="size-full object-contain p-1.5"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <Link
                        href={`/produits/${item.slug}`}
                        onClick={closeCart}
                        className="font-title text-title-sm text-on-surface transition-colors hover:text-primary"
                      >
                        {item.name}
                      </Link>
                      <span className="whitespace-nowrap font-title text-title-sm tabular-nums text-on-surface">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Finition : {item.finish}
                    </span>
                    <div className="flex items-center gap-0.5 text-star">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className="size-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1 font-body text-body-sm text-on-surface-variant">
                        (121)
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-gutter-xs">
                      <div className="inline-flex items-center rounded-full border border-outline bg-surface-container px-2 py-0.5">
                        <button
                          type="button"
                          className="flex size-6 items-center justify-center text-on-surface transition-colors hover:text-primary"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.finish,
                              item.quantity - 1,
                            )
                          }
                          aria-label={`Diminuer la quantité de ${item.name}`}
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center font-label text-label-md tabular-nums text-on-surface">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="flex size-6 items-center justify-center text-on-surface transition-colors hover:text-primary"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.finish,
                              item.quantity + 1,
                            )
                          }
                          aria-label={`Augmenter la quantité de ${item.name}`}
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.finish)}
                        className="inline-flex items-center gap-1 font-body text-body-sm text-on-surface-variant transition-colors hover:text-error"
                        aria-label={`Retirer ${item.name} du panier`}
                      >
                        <Trash2 className="size-4" />
                        <span>Retirer</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-gutter-md border-t border-outline bg-surface p-gutter-lg">
              <form onSubmit={submitPromo} className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <div className="relative flex-1">
                    <Tag
                      className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(event) => setPromoInput(event.target.value)}
                      placeholder="Code promo (ex: CORAL10)"
                      aria-label="Code promo"
                      className="w-full rounded-full border border-outline bg-surface-container py-gutter-sm pl-9 pr-gutter-md font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-primary px-gutter-md py-gutter-sm font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    Appliquer
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={
                      promoFeedback.ok
                        ? "flex items-center gap-1 font-body text-body-sm text-primary"
                        : "font-body text-body-sm text-error"
                    }
                    role="status"
                  >
                    {promoFeedback.ok && <Check className="size-3.5" />}
                    {promoFeedback.message}
                  </p>
                )}
                {promo && !promoFeedback && (
                  <p className="flex items-center justify-between gap-2 font-body text-body-sm text-primary">
                    <span className="flex items-center gap-1">
                      <Check className="size-3.5" />
                      Code {promo} appliqué (-10 %)
                    </span>
                    <button
                      type="button"
                      className="underline underline-offset-2 hover:text-primary-hover"
                      onClick={() => {
                        clearPromo();
                        setPromoFeedback(null);
                        setPromoInput("");
                      }}
                    >
                      Retirer
                    </button>
                  </p>
                )}
              </form>

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
                  <span>Sous-total</span>
                  <span className="font-semibold tabular-nums text-on-surface">
                    {formatPrice(totals.subtotal)}
                  </span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex items-center justify-between font-body text-body-md text-primary">
                    <span>Remise fidélité</span>
                    <span className="font-semibold tabular-nums">
                      −{formatPrice(totals.discount)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
                  <span>Livraison Maroc</span>
                  <span className="font-semibold text-primary">Gratuite</span>
                </div>
                <div className="flex items-center justify-between border-t border-outline pt-gutter-xs font-title text-title-lg text-on-surface">
                  <span>Total TTC</span>
                  <span className="tabular-nums">{formatPrice(totals.total)}</span>
                </div>
              </div>

              <Link
                href="/commande"
                onClick={closeCart}
                className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
              >
                Commander
                <ArrowRight className="size-4" />
              </Link>
              <button
                type="button"
                onClick={continueShopping}
                className="text-center font-label text-label-md text-on-surface-variant transition-colors hover:text-primary"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
