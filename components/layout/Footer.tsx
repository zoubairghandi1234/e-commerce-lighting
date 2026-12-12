import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="showroom"
      className="mt-auto scroll-mt-24 border-t border-outline bg-surface-container"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-page-margin py-section md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-gutter-sm">
          <Image
            src="/images/logo-coral-bay.png"
            alt="Coral Bay Lighting"
            width={1600}
            height={581}
            className="h-14 w-auto self-start object-contain mix-blend-multiply"
          />
          <p className="text-pretty font-body text-body-sm text-on-surface-variant">
            Maison marocaine d&apos;éclairage architectural et décoratif. Conseil sur
            mesure pour particuliers, architectes et hôtellerie.
          </p>
          <p className="font-mono text-mono-md text-primary">CASABLANCA • MAROC</p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="mb-1 font-title text-title-sm text-on-surface">
            Showroom Casablanca
          </h3>
          <p className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            142 Boulevard d&apos;Anfa, Quartier Racine, Casablanca 20050
          </p>
          <p className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
            <Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
            Lun – Sam : 9h30 – 19h30
          </p>
          <a
            href="tel:+212522394810"
            className="flex items-center gap-2 font-body text-body-sm font-semibold tabular-nums text-primary"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            +212 522 39 48 10
          </a>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="mb-1 font-title text-title-sm text-on-surface">
            Service Client
          </h3>
          <Link
            href="/compte"
            className="font-body text-body-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            Suivi de commande
          </Link>
          <Link
            href="/contact#devis"
            className="font-body text-body-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            Devis &amp; Projets Architectes
          </Link>
          <Link
            href="/contact#garantie"
            className="font-body text-body-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            Garantie 2 ans &amp; SAV
          </Link>
          <Link
            href="/contact#retours"
            className="font-body text-body-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            Retours sous 14 jours
          </Link>
          <Link
            href="/luminaires"
            className="font-body text-body-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            Tous nos luminaires
          </Link>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-sm text-on-surface">
            Garanties Livraison Maroc
          </h3>
          <p className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
            <Truck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Casablanca &amp; Rabat : 24h ouvrées
              <br />
              Marrakech, Tanger, Agadir, Fès : 48–72h
            </span>
          </p>
          <p className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            Garantie 2 ans &amp; paiement à la livraison (COD) ou CMI
          </p>
          <p className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
            <RotateCcw
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            Retours sous 14 jours, hors pièces sur mesure
          </p>
        </div>
      </div>

      <div className="border-t border-outline">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-sm px-page-margin py-gutter-md">
          <span className="font-body text-body-sm text-on-surface-variant">
            © 2026 Coral Bay Lighting Maroc. Tous droits réservés.
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Prix affichés en Dirhams Marocains (MAD) TTC
          </span>
        </div>
      </div>
    </footer>
  );
}
