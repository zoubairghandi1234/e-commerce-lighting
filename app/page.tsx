import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { ProductExplorer } from "@/components/products/ProductExplorer";
import { homeCategories } from "@/data/categories";
import { homepageProductSlugs, products } from "@/data/products";

export default function HomePage() {
  const homepageProducts = homepageProductSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-page-margin pb-gutter-md pt-gutter-lg">
        <div className="grid grid-cols-1 items-center overflow-hidden rounded-xl bg-hero-sand lg:grid-cols-12">
          <div className="flex flex-col items-start gap-gutter-md p-gutter-xl lg:col-span-7 lg:p-section">
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-accent px-gutter-md py-gutter-xs font-label text-label-md text-on-accent">
              <Zap className="size-4 fill-current" aria-hidden="true" />
              Collection Lumière Architecturale
            </span>
            <h1 className="text-balance font-display text-display-lg-mobile text-on-hero-sand lg:text-display-lg">
              Lustres, suspensions et appliques design pour sublimer chaque pièce.
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface">
              Showroom à Casablanca, livraison partout au Maroc.
            </p>
            <div className="pt-gutter-xs">
              <Link
                href="/luminaires"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-gutter-xl py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover"
              >
                Explorer le catalogue
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative h-full min-h-[280px] lg:col-span-5 lg:min-h-[380px]">
            <Image
              src="/images/products/real/suspension-sculpturale-laiton-studio.webp"
              alt="Suspension sculpturale en laiton brossé et verre opalin Coral Bay Lighting"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-contain p-4"
            />
          </div>
        </div>
      </section>

      <section
        id="catalogue"
        className="mx-auto max-w-7xl scroll-mt-24 px-page-margin py-gutter-lg"
      >
        <h2 className="mb-gutter-lg font-headline text-headline-md text-on-surface">
          Luminaires sélectionnés pour vous
        </h2>
        <ProductExplorer products={homepageProducts} showType priorities={4} />
      </section>

      <section
        id="categories"
        className="mx-auto max-w-7xl scroll-mt-24 px-page-margin pb-section pt-gutter-lg"
      >
        <h2 className="mb-gutter-lg font-headline text-headline-md text-on-surface">
          Catégories populaires
        </h2>
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
          {homeCategories.map((category) => {
            const count = products.filter(category.filter).length;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="flex items-center gap-gutter-md rounded-input bg-surface-container p-gutter-md transition-colors hover:bg-surface-muted"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-sm bg-surface">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    {category.name}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {count} modèle{count > 1 ? "s" : ""} disponible
                    {count > 1 ? "s" : ""}
                  </p>
                </div>
                <ArrowRight
                  className="ml-auto size-4 text-on-surface-variant"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
