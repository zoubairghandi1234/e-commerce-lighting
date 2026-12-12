import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutContent } from "@/components/cart/CheckoutContent";

export const metadata: Metadata = {
  title: "Commande & paiement",
  description:
    "Finalisez votre commande Coral Bay Lighting : livraison partout au Maroc, paiement à la livraison, carte bancaire ou virement.",
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-page-margin py-gutter-xl">
      <nav className="mb-gutter-lg" aria-label="Fil d'Ariane">
        <ol className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              Accueil
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/panier" className="transition-colors hover:text-primary">
              Panier
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-on-surface">Finaliser la commande</li>
        </ol>
      </nav>

      <CheckoutContent />
    </main>
  );
}
