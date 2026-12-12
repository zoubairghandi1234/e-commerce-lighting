import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/catalog";

interface ProductGridProps {
  products: Product[];
  priorities?: number;
}

export function ProductGrid({ products, priorities = 0 }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < priorities}
        />
      ))}
    </div>
  );
}

export function ProgressBar() {
  return (
    <div className="mt-gutter-lg h-0.5 w-full overflow-hidden rounded-full bg-outline">
      <div className="h-full w-1/3 rounded-full bg-on-surface" />
    </div>
  );
}
