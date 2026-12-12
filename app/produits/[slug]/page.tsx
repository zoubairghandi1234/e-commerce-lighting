import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown, Store, Truck, Zap } from "lucide-react";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { RecentlyViewed } from "@/components/products/RecentlyViewed";
import { Stars } from "@/components/products/Stars";
import { categoryBySlug } from "@/data/categories";
import { getRelatedProducts, productBySlug, products } from "@/data/products";
import { formatPrice } from "@/lib/format";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Every part of this page depends on the product slug. It is generated statically
// per slug, so blocking the route is preferable to an empty suspended shell.
export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug[slug];

  if (!product) {
    return { title: "Produit introuvable" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = productBySlug[slug];

  if (!product) {
    notFound();
  }

  const category = categoryBySlug[product.category];
  const related = getRelatedProducts(product, 4);
  const installment = Math.round(product.price / 4);

  return (
    <main className="flex-1">
      <nav
        aria-label="Fil d'Ariane"
        className="mx-auto max-w-7xl px-page-margin pb-gutter-md pt-gutter-lg"
      >
        <ol className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              Accueil
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/luminaires" className="transition-colors hover:text-primary">
              Luminaires
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={category.href} className="transition-colors hover:text-primary">
              {category.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-on-surface">{product.name}</li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-gutter-xl px-page-margin pb-section lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProductGallery images={product.gallery} name={product.name} />
        </div>

        <div className="flex flex-col gap-gutter-lg lg:col-span-6">
          <div className="flex flex-col gap-gutter-sm border-b border-outline pb-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs rounded-full bg-accent px-gutter-sm py-gutter-xs font-label text-label-sm text-on-accent">
                <Zap className="size-3.5 fill-current" aria-hidden="true" />
                {product.lightSource}
              </span>
              <span className="font-mono text-mono-md text-on-surface-variant">
                REF. {product.sku}
              </span>
            </div>
            <h1 className="text-balance font-headline text-headline-lg text-on-surface">
              {product.name}
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">
              {product.description}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-xs pt-1">
              <Stars />
              <span className="font-body text-body-sm text-on-surface-variant">
                ({product.reviews} avis vérifiés)
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-lg">
            <div className="flex flex-wrap items-baseline gap-gutter-sm">
              <span className="font-headline text-headline-md tabular-nums text-on-surface">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="font-body text-body-md tabular-nums text-on-surface-variant line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              {product.oldPrice && (
                <span className="rounded-full bg-accent-soft px-2 py-0.5 font-label text-label-sm text-on-accent-soft">
                  −
                  {Math.round(
                    ((product.oldPrice - product.price) / product.oldPrice) * 100,
                  )}
                  %
                </span>
              )}
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              ou {formatPrice(installment)} / mois en 4x sans frais • Devis architecte
              &amp; projets sur demande
            </p>
          </div>

          <ProductPurchase product={product} />

          <div className="divide-y divide-outline rounded-card border border-outline bg-surface">
            <div className="flex items-start gap-gutter-md p-gutter-md">
              <Truck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-title text-title-sm text-on-surface">
                  Livraison partout au Maroc
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Livraison offerte dès 2 000 MAD • Expédition sécurisée 24–72h
                  (Casablanca, Rabat, Marrakech, Tanger...)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-gutter-md p-gutter-md">
              <Store className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-title text-title-sm text-on-surface">
                  Retrait et conseil au Showroom Casablanca
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Retrait gratuit sous 2h au 142 Bd d&apos;Anfa, Quartier Racine •
                  Lun–Sam 9h30–19h30
                </p>
              </div>
            </div>
          </div>

          <details className="group rounded-card border border-outline bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between p-gutter-md font-title text-title-sm text-on-surface [&::-webkit-details-marker]:hidden">
              Fiche technique
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <dl className="grid grid-cols-1 gap-x-gutter-lg gap-y-gutter-sm border-t border-outline p-gutter-md sm:grid-cols-2">
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant">
                  Matériau
                </dt>
                <dd className="font-body text-body-md text-on-surface">
                  {product.material}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant">
                  Dimensions
                </dt>
                <dd className="font-body text-body-md text-on-surface">
                  {product.dimensions}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant">
                  Source lumineuse
                </dt>
                <dd className="font-body text-body-md text-on-surface">
                  {product.lightSource}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wide text-on-surface-variant">
                  Référence
                </dt>
                <dd className="font-mono text-mono-md text-on-surface">{product.sku}</dd>
              </div>
            </dl>
          </details>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-page-margin pb-section">
        <h2 className="mb-gutter-lg font-headline text-headline-md text-on-surface">
          Produits similaires qui pourraient vous plaire
        </h2>
        <ProductGrid products={related} />
        <div className="mt-gutter-lg h-0.5 w-full overflow-hidden rounded-full bg-outline">
          <div className="h-full w-1/3 rounded-full bg-on-surface" />
        </div>
      </section>

      <RecentlyViewed currentSlug={product.slug} />
    </main>
  );
}
