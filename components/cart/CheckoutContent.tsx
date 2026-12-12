"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Pencil,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { PromoForm } from "@/components/cart/PromoForm";
import { formatPrice } from "@/lib/format";
import { ORDER_STORAGE_KEY } from "@/lib/cart";
import type { CartItem, CartTotals, StoredOrder } from "@/types/catalog";

const cities = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", "Fès"];

const inputClass =
  "w-full rounded-input border border-outline bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary";

export function CheckoutContent() {
  const { items, totals, ready, promo, clearCart, openCart } = useCart();
  const [name, setName] = useState("Salma Bennani");
  const [phone, setPhone] = useState("+212 6 61 48 92 10");
  const [city, setCity] = useState("Casablanca");
  const [address, setAddress] = useState("24 Rue Abou Kacem Chabbi, Racine");
  const [deliveryMode, setDeliveryMode] = useState<"domicile" | "showroom">(
    "domicile",
  );
  const [payment, setPayment] = useState<"cod" | "cmi" | "virement">("cod");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [orderReference, setOrderReference] = useState("");
  const [snapshotItems, setSnapshotItems] = useState<CartItem[]>([]);
  const [snapshotTotals, setSnapshotTotals] = useState<CartTotals | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (confirmed) {
      bannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [confirmed]);

  const displayItems = confirmed ? snapshotItems : items;
  const displayTotals = confirmed ? snapshotTotals ?? totals : totals;
  const displayPromo = confirmed ? null : promo;

  function confirmOrder() {
    if (!name.trim()) {
      setError("Merci d'indiquer votre nom complet.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setError("Merci d'indiquer un numéro de téléphone marocain valide.");
      return;
    }
    if (deliveryMode === "domicile" && !address.trim()) {
      setError("Merci d'indiquer une adresse de livraison.");
      return;
    }
    if (items.length === 0) {
      setError("Votre panier est vide.");
      return;
    }

    setError("");
    const reference = `CBL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const orderItems = [...items];
    const orderTotals = totals;
    const order: StoredOrder = {
      reference,
      date: new Date().toISOString(),
      total: orderTotals.total,
      itemCount: orderTotals.itemCount,
      customerName: name.trim(),
    };

    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // The confirmation is still displayed if storage is unavailable.
    }

    setSnapshotItems(orderItems);
    setSnapshotTotals(orderTotals);
    setOrderReference(reference);
    setConfirmed(true);
    clearCart();
  }

  if (!ready) {
    return (
      <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">
        <div className="space-y-gutter-lg lg:col-span-7">
          <div className="h-72 animate-pulse rounded-card bg-surface-container" />
          <div className="h-96 animate-pulse rounded-card bg-surface-container" />
        </div>
        <div className="h-96 animate-pulse rounded-card bg-surface-container lg:col-span-5" />
      </div>
    );
  }

  if (!confirmed && items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-gutter-md rounded-card border border-outline bg-surface-container px-gutter-lg py-section text-center">
        <ShoppingBag className="size-10 text-on-surface-variant" aria-hidden="true" />
        <div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Votre panier est vide
          </h1>
          <p className="mt-1 font-body text-body-md text-on-surface-variant">
            Ajoutez des luminaires à votre panier pour finaliser votre commande.
          </p>
        </div>
        <Link
          href="/luminaires"
          className="inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
        >
          Découvrir nos luminaires
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
      <div className="flex flex-col gap-gutter-lg lg:col-span-7">
        <section className="flex flex-col gap-gutter-md rounded-card border border-outline bg-surface p-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md">
            <h1 className="font-headline text-headline-md text-on-surface">
              Articles &amp; Livraison
            </h1>
            {!confirmed && (
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
              >
                <Pencil className="size-3.5" />
                Modifier
              </button>
            )}
          </div>

          <div className="divide-y divide-outline">
            {displayItems.map((item) => (
              <div
                key={`${item.productId}-${item.finish}`}
                className="flex flex-wrap items-center gap-gutter-md py-gutter-md"
              >
                <Link
                  href={`/produits/${item.slug}`}
                  className="size-16 shrink-0 overflow-hidden rounded-card bg-surface-container sm:size-20"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={160}
                    height={160}
                    className="size-full object-contain p-1.5"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <h2 className="font-title text-title-md text-on-surface">
                    {item.name}
                  </h2>
                  <p className="line-clamp-2 font-body text-body-sm text-on-surface-variant sm:line-clamp-none">
                    Finition : {item.finish} • {item.subtitle}
                  </p>
                </div>
                <div className="flex w-full shrink-0 items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-sm text-left sm:w-auto sm:border-0 sm:pt-0 sm:text-right">
                  <div className="font-title text-title-md tabular-nums text-on-surface">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                  <div className="font-body text-body-sm tabular-nums text-on-surface-variant">
                    Quantité : {String(item.quantity).padStart(2, "0")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-gutter-lg rounded-card border border-outline bg-surface p-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              Informations de livraison
            </h2>
            <span className="font-label text-label-md text-primary">
              Maroc uniquement
            </span>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
            <label
              className={
                deliveryMode === "domicile"
                  ? "flex cursor-pointer items-start gap-gutter-sm rounded-input border-2 border-primary bg-primary-container p-gutter-md"
                  : "flex cursor-pointer items-start gap-gutter-sm rounded-input border border-outline bg-surface p-gutter-md hover:border-primary"
              }
            >
              <input
                type="radio"
                name="delivery_mode"
                value="domicile"
                checked={deliveryMode === "domicile"}
                onChange={() => setDeliveryMode("domicile")}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block font-title text-title-sm text-on-primary-container">
                  Livraison à domicile
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Casablanca 24h • Maroc 48–72h
                </span>
              </span>
            </label>
            <label
              className={
                deliveryMode === "showroom"
                  ? "flex cursor-pointer items-start gap-gutter-sm rounded-input border-2 border-primary bg-primary-container p-gutter-md"
                  : "flex cursor-pointer items-start gap-gutter-sm rounded-input border border-outline bg-surface p-gutter-md hover:border-primary"
              }
            >
              <input
                type="radio"
                name="delivery_mode"
                value="showroom"
                checked={deliveryMode === "showroom"}
                onChange={() => setDeliveryMode("showroom")}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block font-title text-title-sm text-on-surface">
                  Retrait Showroom Casablanca
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  142 Bd d&apos;Anfa • Prêt sous 2h
                </span>
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                Nom complet
              </span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                className={inputClass}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                Téléphone Maroc (+212)
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                inputMode="tel"
                className={`${inputClass} tabular-nums`}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Ville</span>
              <select
                value={city}
                onChange={(event) => setCity(event.target.value)}
                autoComplete="address-level2"
                className={inputClass}
              >
                {cities.map((cityName) => (
                  <option key={cityName}>{cityName}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                Adresse {deliveryMode === "showroom" ? "(facultatif)" : ""}
              </span>
              <input
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                autoComplete="street-address"
                className={inputClass}
              />
            </label>
          </div>

          {deliveryMode === "showroom" && (
            <p className="rounded-input bg-primary-container px-gutter-md py-gutter-sm font-body text-body-sm text-on-primary-container">
              Retrait gratuit au 142 Bd d&apos;Anfa, Quartier Racine, Casablanca.
              Vous serez contacté par téléphone dès que votre commande est prête.
            </p>
          )}

          {error && (
            <p
              className="flex items-center gap-2 rounded-input bg-error/10 px-gutter-md py-gutter-sm font-body text-body-sm text-error"
              role="alert"
            >
              <AlertCircle className="size-4 shrink-0" />
              {error}
            </p>
          )}
        </section>
      </div>

      <aside className="lg:col-span-5">
        <section className="flex flex-col gap-gutter-lg rounded-card border border-outline bg-surface p-gutter-lg">
          <h2 className="font-headline text-headline-md text-on-surface">
            Récapitulatif de commande
          </h2>

          {!confirmed && <PromoForm />}

          <div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
            <h3 className="font-title text-title-sm text-on-surface">
              Mode de paiement
            </h3>

            <label className="flex cursor-pointer items-center gap-gutter-sm py-1">
              <input
                type="radio"
                name="payment_method"
                value="cod"
                checked={payment === "cod"}
                onChange={() => setPayment("cod")}
                className="size-4 accent-primary"
              />
              <Banknote className="size-4 text-primary" aria-hidden="true" />
              <span className="font-body text-body-md text-on-surface">
                Paiement à la livraison (COD)
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-gutter-sm py-1">
              <input
                type="radio"
                name="payment_method"
                value="cmi"
                checked={payment === "cmi"}
                onChange={() => setPayment("cmi")}
                className="size-4 accent-primary"
              />
              <CreditCard className="size-4 text-primary" aria-hidden="true" />
              <span className="font-body text-body-md text-on-surface">
                Carte bancaire (CMI / Visa / Mastercard)
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-gutter-sm py-1">
              <input
                type="radio"
                name="payment_method"
                value="virement"
                checked={payment === "virement"}
                onChange={() => setPayment("virement")}
                className="size-4 accent-primary"
              />
              <Building2 className="size-4 text-primary" aria-hidden="true" />
              <span className="font-body text-body-md text-on-surface">
                Virement bancaire
              </span>
            </label>
          </div>

          <div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
            <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
              <span>Sous-total</span>
              <span className="tabular-nums text-on-surface">
                {formatPrice(displayTotals.subtotal)}
              </span>
            </div>
            {displayTotals.discount > 0 && (
              <div className="flex items-center justify-between font-body text-body-md text-primary">
                <span>Remise {displayPromo ? `(${displayPromo})` : ""}</span>
                <span className="font-semibold tabular-nums">
                  −{formatPrice(displayTotals.discount)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
              <span>Frais de livraison</span>
              <span className="font-semibold text-primary">
                {deliveryMode === "domicile"
                  ? "Gratuit (Casablanca 24h)"
                  : "Retrait showroom gratuit"}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-outline pt-gutter-md font-title text-title-lg text-on-surface">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(displayTotals.total)}</span>
            </div>
          </div>

          {!confirmed ? (
            <button
              type="button"
              onClick={confirmOrder}
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
            >
              Confirmer la commande
            </button>
          ) : (
            <div
              ref={bannerRef}
              className="flex items-start gap-gutter-sm rounded-input bg-primary-container p-gutter-md text-on-primary-container"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-title-sm">Commande confirmée — Merci !</p>
                <p className="font-body text-body-sm">
                  Réf. {orderReference} • Notre équipe Casablanca prépare votre
                  expédition. Un conseiller vous contactera au {phone}.
                </p>
                <Link
                  href="/compte"
                  className="mt-2 inline-block font-label text-label-sm text-primary underline underline-offset-2"
                >
                  Suivre ma commande
                </Link>
              </div>
            </div>
          )}

          {!confirmed && (
            <p className="flex items-center justify-center gap-1 font-body text-body-sm text-on-surface-variant">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              Commande sécurisée • Livraison partout au Maroc
            </p>
          )}
        </section>
      </aside>
    </div>
  );
}
