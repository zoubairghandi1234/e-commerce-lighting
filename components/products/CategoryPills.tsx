import Link from "next/link";
import { categories } from "@/data/categories";
import { cn } from "@/lib/format";
import type { CategorySlug } from "@/types/catalog";

export function CategoryPills({
  activeSlug,
  className,
}: {
  activeSlug?: CategorySlug;
  className?: string;
}) {
  return (
    <nav
      className={cn("flex flex-wrap items-center gap-gutter-sm", className)}
      aria-label="Filtrer par catégorie"
    >
      <Link
        href="/luminaires"
        className={cn(
          "inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors",
          !activeSlug
            ? "bg-primary text-on-primary hover:bg-primary-hover"
            : "bg-surface-container text-on-surface hover:bg-surface-muted",
        )}
      >
        Tous
      </Link>
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={category.href}
          aria-current={activeSlug === category.slug ? "page" : undefined}
          className={cn(
            "inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors",
            activeSlug === category.slug
              ? "bg-primary text-on-primary hover:bg-primary-hover"
              : "bg-surface-container text-on-surface hover:bg-surface-muted",
          )}
        >
          {category.shortName}
        </Link>
      ))}
    </nav>
  );
}
