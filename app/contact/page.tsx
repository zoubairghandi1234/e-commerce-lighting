import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact, devis & showroom",
  description:
    "Contactez Coral Bay Lighting à Casablanca : conseil produit, devis projets architectes, garantie 2 ans, retours sous 14 jours et livraison partout au Maroc.",
};

const services = [
  {
    id: "devis",
    icon: Ruler,
    title: "Devis & projets architectes",
    body: "Plans, quantités, plans de lumière, échantillons de finitions : notre bureau d'études accompagne architectes, décorateurs et projets hôteliers au Maroc. Réponse sous 48h ouvrées.",
  },
  {
    id: "garantie",
    icon: ShieldCheck,
    title: "Garantie 2 ans & SAV",
    body: "Toutes nos pièces sont garanties 2 ans pièces et main-d'œuvre. Notre atelier Casablanca assure le diagnostic, le remplacement des pièces et la remise en état de vos luminaires.",
  },
  {
    id: "retours",
    icon: RotateCcw,
    title: "Retours sous 14 jours",
    body: "Vous changez d'avis ? Retournez votre luminaire sous 14 jours dans son emballage d'origine, hors pièces sur mesure. Remboursement ou échange au showroom de Casablanca.",
  },
  {
    id: "livraison",
    icon: Truck,
    title: "Livraison partout au Maroc",
    body: "Casablanca et Rabat en 24h ouvrées, Marrakech, Tanger, Agadir et Fès en 48–72h. Livraison offerte dès 2 000 MAD, emballage renforcé et suivi par SMS.",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl">
      <nav aria-label="Fil d'Ariane">
        <ol className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              Accueil
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-on-surface">Contact &amp; showroom</li>
        </ol>
      </nav>

      <header className="flex flex-col gap-gutter-sm">
        <h1 className="text-balance font-headline text-headline-lg text-on-surface">
          Parlons de votre projet lumière
        </h1>
        <p className="max-w-2xl text-pretty font-body text-body-md text-on-surface-variant">
          Une question sur une pièce, un devis pour un projet complet ou un suivi
          de commande : notre équipe du showroom de Casablanca vous répond sous
          24h ouvrées.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
        <section className="rounded-card border border-outline bg-surface p-gutter-lg lg:col-span-7">
          <h2 className="mb-gutter-lg font-headline text-headline-md text-on-surface">
            Écrivez-nous
          </h2>
          <ContactForm />
        </section>

        <aside className="flex flex-col gap-gutter-lg lg:col-span-5">
          <section className="flex flex-col gap-gutter-md rounded-card border border-outline bg-surface p-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              Showroom Casablanca
            </h2>
            <p className="flex items-start gap-2 font-body text-body-md text-on-surface-variant">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              142 Boulevard d&apos;Anfa, Quartier Racine, Casablanca 20050
            </p>
            <p className="flex items-center gap-2 font-body text-body-md text-on-surface-variant">
              <Clock className="size-5 shrink-0 text-primary" aria-hidden="true" />
              Lundi – Samedi : 9h30 – 19h30
            </p>
            <a
              href="tel:+212522394810"
              className="flex items-center gap-2 font-body text-body-md font-semibold tabular-nums text-primary"
            >
              <Phone className="size-5 shrink-0" aria-hidden="true" />
              +212 522 39 48 10
            </a>
            <a
              href="tel:+212603048144"
              className="flex items-center gap-2 font-body text-body-md font-semibold tabular-nums text-primary"
            >
              <Phone className="size-5 shrink-0" aria-hidden="true" />
              06 03 04 81 44 (mobile &amp; WhatsApp)
            </a>
            <a
              href="mailto:contact@coralbaylighting.ma"
              className="flex items-center gap-2 font-body text-body-md text-primary"
            >
              <Mail className="size-5 shrink-0" aria-hidden="true" />
              contact@coralbaylighting.ma
            </a>
            <p className="rounded-input bg-surface-container p-gutter-md font-body text-body-sm text-on-surface-variant">
              Parking visiteurs sur place. Retrait des commandes en ligne sous 2h
              au showroom, du lundi au samedi.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm rounded-card bg-primary-container p-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-primary-container">
              Vous préférez être rappelé ?
            </h2>
            <p className="font-body text-body-sm text-on-primary-container">
              Appelez-nous directement de 9h30 à 19h30 ou laissez vos coordonnées
              dans le formulaire : nous vous rappelons au moment qui vous convient,
              partout au Maroc.
            </p>
            <a
              href="tel:+212603048144"
              className="mt-1 inline-flex w-fit items-center justify-center rounded-full bg-primary px-gutter-lg py-2 font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
            >
              Appeler le showroom
            </a>
          </section>
        </aside>
      </div>

      <section className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
        {services.map(({ id, icon: Icon, title, body }) => (
          <article
            key={id}
            id={id}
            className="flex scroll-mt-28 flex-col gap-gutter-sm rounded-card border border-outline bg-surface-container p-gutter-lg"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-surface text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="font-title text-title-lg text-on-surface">{title}</h2>
            <p className="font-body text-body-sm text-on-surface-variant">{body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
