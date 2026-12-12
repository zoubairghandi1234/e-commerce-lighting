import { CalendarCheck, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { showroomInfo } from "@/data/showroom";

export function ShowroomVisit() {
  return (
    <div className="grid grid-cols-1 gap-gutter-lg rounded-xl border border-outline bg-surface-container p-gutter-lg md:grid-cols-2 lg:p-section">
      <div className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">
          Venez nous rendre visite
        </h2>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          Notre équipe vous accueille dans un espace pensé pour voir les luminaires
          en vrai, comparer les matières et les formats, et choisir la lumière qui
          convient à chaque pièce de votre intérieur.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-gutter-lg">
        <dl className="flex flex-col gap-gutter-sm">
          <div className="flex items-start gap-gutter-sm">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <dt className="font-label text-label-md uppercase tracking-wide text-on-surface-variant">
                Adresse
              </dt>
              <dd className="font-body text-body-md text-on-surface">
                {showroomInfo.city}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-gutter-sm">
            <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <dt className="font-label text-label-md uppercase tracking-wide text-on-surface-variant">
                Téléphone
              </dt>
              <dd>
                <a
                  href={showroomInfo.phoneHref}
                  className="font-body text-body-md font-semibold tabular-nums text-primary transition-colors hover:text-primary-hover"
                >
                  {showroomInfo.phoneLabel}
                </a>
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-gutter-sm">
            <CalendarCheck
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <dt className="font-label text-label-md uppercase tracking-wide text-on-surface-variant">
                Disponibilité
              </dt>
              <dd className="font-body text-body-md text-on-surface">
                {showroomInfo.availability}
              </dd>
            </div>
          </div>
        </dl>

        <div className="flex flex-wrap gap-gutter-sm">
          <a
            href={showroomInfo.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
          >
            <Phone className="size-4" aria-hidden="true" />
            Nous appeler
          </a>
          <a
            href={showroomInfo.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors hover:bg-primary hover:text-on-primary"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={showroomInfo.directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-strong px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Obtenir l&apos;itinéraire
          </a>
        </div>
      </div>
    </div>
  );
}
