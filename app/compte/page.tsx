import type { Metadata } from "next";
import Link from "next/link";
import { AccountContent } from "@/components/account/AccountContent";

export const metadata: Metadata = {
  title: "Mon compte",
  description:
    "Suivez votre commande, retrouvez vos luminaires favoris et vos coordonnées Coral Bay Lighting.",
};

export default function AccountPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl">
      <nav className="mb-0" aria-label="Fil d'Ariane">
        <ol className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              Accueil
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-on-surface">Mon compte</li>
        </ol>
      </nav>

      <div className="flex flex-col gap-gutter-sm">
        <h1 className="text-balance font-headline text-headline-lg text-on-surface">
          Mon compte
        </h1>
        <p className="max-w-2xl text-pretty font-body text-body-md text-on-surface-variant">
          Retrouvez le suivi de votre commande, vos pièces favorites et les
          coordonnées de votre showroom Coral Bay à Casablanca.
        </p>
      </div>

      <AccountContent />
    </main>
  );
}
