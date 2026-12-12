import Link from "next/link";
import { ArrowLeft, Lightbulb } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-gutter-lg px-page-margin py-section text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-primary-container text-primary">
        <Lightbulb className="size-7" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-gutter-sm">
        <p className="font-mono text-mono-md uppercase tracking-widest text-primary">
          Erreur 404
        </p>
        <h1 className="text-balance font-headline text-headline-lg text-on-surface">
          Cette lumière ne s&apos;allume pas…
        </h1>
        <p className="mx-auto max-w-md text-pretty font-body text-body-md text-on-surface-variant">
          La page demandée n&apos;existe pas ou a été déplacée. Retrouvez nos
          lustres, suspensions, appliques et lampadaires dans le catalogue.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-gutter-md">
        <Link
          href="/"
          className="inline-flex items-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/luminaires"
          className="inline-flex items-center justify-center rounded-full border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors hover:bg-primary hover:text-on-primary"
        >
          Voir le catalogue
        </Link>
      </div>
    </main>
  );
}
