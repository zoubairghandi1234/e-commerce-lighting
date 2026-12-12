import { CategoryPills } from "@/components/products/CategoryPills";
import { ProductExplorer } from "@/components/products/ProductExplorer";
import { categoryBySlug } from "@/data/categories";
import { getCategoryProducts } from "@/data/products";
import type { CategorySlug } from "@/types/catalog";

export function CategoryListing({ slug }: { slug: CategorySlug }) {
  const category = categoryBySlug[slug];
  const products = getCategoryProducts(slug);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl">
      <div className="flex flex-col gap-gutter-sm">
        <h1 className="text-balance font-headline text-headline-lg text-on-surface">
          {category.title}
        </h1>
        <p className="max-w-2xl text-pretty font-body text-body-md text-on-surface-variant">
          {category.intro}
        </p>
      </div>

      <CategoryPills activeSlug={slug} />

      <ProductExplorer
        products={products}
        priorities={2}
        emptyMessage="Aucune pièce ne correspond à ces filtres dans cette catégorie. Réinitialisez les filtres pour voir toute la collection."
      />
    </main>
  );
}
