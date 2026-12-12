import type { Metadata } from "next";
import { CartPageOpener } from "@/components/cart/CartPageOpener";

export const metadata: Metadata = {
  title: "Votre panier",
  description:
    "Retrouvez les luminaires sélectionnés, ajustez les quantités et finalisez votre commande Coral Bay Lighting.",
};

export default function CartPage() {
  return (
    <main className="relative flex-1 bg-surface-container">
      <CartPageOpener />
      <div
        className="pointer-events-none mx-auto max-w-7xl select-none px-page-margin py-gutter-xl opacity-35"
        aria-hidden="true"
      >
        <div className="mb-gutter-xl rounded-xl bg-hero-sand p-section">
          <p className="max-w-3xl font-display text-display-lg text-on-hero-sand">
            Lustres, suspensions et appliques design pour sublimer chaque pièce.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
          <div className="aspect-square rounded-card bg-surface" />
          <div className="aspect-square rounded-card bg-surface" />
          <div className="aspect-square rounded-card bg-surface" />
          <div className="aspect-square rounded-card bg-surface" />
        </div>
      </div>
    </main>
  );
}
