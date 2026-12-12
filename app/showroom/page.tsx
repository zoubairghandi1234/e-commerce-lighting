import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  MessagesSquare,
  Palette,
} from "lucide-react";
import { ShowroomGallery } from "@/components/showroom/ShowroomGallery";
import { ShowroomVisit } from "@/components/showroom/ShowroomVisit";

export const metadata: Metadata = {
  title: "Showroom Casablanca",
  description:
    "Découvrez le showroom Coral Bay Lighting à Casablanca : collections de lustres, suspensions, appliques et lampes design. Contactez-nous pour organiser votre visite.",
};

const experiences = [
  {
    icon: Lightbulb,
    title: "Découvrir les collections",
    body: "Voir en vrai les lustres, suspensions, appliques et lampes à poser de la collection Coral Bay Lighting.",
  },
  {
    icon: Palette,
    title: "Explorer les designs",
    body: "Comparer les matières, les finitions et les formats pour trouver la pièce juste pour votre intérieur.",
  },
  {
    icon: MessagesSquare,
    title: "Recevoir des conseils",
    body: "Échanger avec notre équipe sur la lumière adaptée à chaque pièce : salon, salle à manger, chambre ou entrée.",
  },
];

export default function ShowroomPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-7xl px-page-margin pt-gutter-lg">
        <nav aria-label="Fil d'Ariane">
          <ol className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-on-surface">Showroom</li>
          </ol>
        </nav>
      </div>

      <section
        aria-labelledby="showroom-title"
        className="mx-auto w-full max-w-7xl px-page-margin pt-gutter-md"
      >
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl bg-hero-sand lg:grid-cols-12">
          <div className="flex flex-col items-start gap-gutter-md p-gutter-lg lg:col-span-7 lg:p-section">
            <span className="font-mono text-mono-md uppercase tracking-[0.18em] text-primary">
              Notre showroom
            </span>
            <h1
              id="showroom-title"
              className="text-balance font-display text-display-lg-mobile text-on-hero-sand lg:text-display-lg"
            >
              Découvrez notre showroom à Casablanca
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface">
              Plongez dans l&apos;univers Coral Bay Lighting et découvrez notre
              collection de luminaires, suspensions, lustres et appliques design
              pour sublimer chaque intérieur.
            </p>
            <Link
              href="/contact"
              className="mt-gutter-xs inline-flex items-center justify-center gap-2 rounded-full bg-primary px-gutter-xl py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
            >
              Nous contacter
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[400px]">
            <Image
              src="/images/site/showroom.jpg"
              alt="Lustres en laiton suspendus dans un espace d'exposition aux murs clairs"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="showroom-gallery-title"
        className="mx-auto w-full max-w-7xl px-page-margin py-section"
      >
        <div className="mb-gutter-lg flex max-w-2xl flex-col gap-gutter-xs">
          <h2
            id="showroom-gallery-title"
            className="font-headline text-headline-md text-on-surface"
          >
            La collection en images
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Lustres, suspensions, appliques et inspirations d&apos;intérieur.
            Galerie de collection : pièces et ambiances Coral Bay Lighting.
          </p>
        </div>
        <ShowroomGallery />
      </section>

      <section className="mx-auto w-full max-w-7xl px-page-margin pb-section">
        <ShowroomVisit />
      </section>

      <section
        aria-labelledby="showroom-experience-title"
        className="mx-auto w-full max-w-7xl px-page-margin pb-section"
      >
        <div className="mb-gutter-lg flex max-w-2xl flex-col gap-gutter-xs">
          <h2
            id="showroom-experience-title"
            className="font-headline text-headline-md text-on-surface"
          >
            Une visite, un conseil sur mesure
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Que vous cherchiez une pièce unique ou la lumière de toute une maison,
            notre équipe vous accompagne dans le choix des luminaires et des
            ambiances. Prenez le temps d&apos;essayer, de comparer et de repartir
            avec la solution qui vous ressemble.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-3">
          {experiences.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="flex flex-col gap-gutter-sm rounded-card border border-outline bg-surface p-gutter-lg"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary-container text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-page-margin pb-section">
        <div className="flex flex-col items-center gap-gutter-md rounded-xl bg-primary p-gutter-lg text-center lg:p-section">
          <h2 className="max-w-2xl text-balance font-display text-display-lg-mobile text-on-primary lg:text-display-lg">
            Illuminez votre intérieur avec Coral Bay Lighting
          </h2>
          <p className="max-w-xl text-pretty font-body text-body-lg text-on-primary/80">
            Découvrez notre collection et trouvez le luminaire idéal pour votre
            espace.
          </p>
          <Link
            href="/luminaires"
            className="mt-gutter-xs inline-flex items-center justify-center gap-2 rounded-full bg-accent px-gutter-xl py-3 font-label text-label-lg text-on-accent transition-opacity hover:opacity-90"
          >
            Découvrir nos luminaires
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
