"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X, Zap } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { categoryLabels } from "@/data/categories";
import { cn } from "@/lib/format";
import type { CategorySlug, Product } from "@/types/catalog";

type SortKey = "selection" | "popularite" | "prix-asc" | "prix-desc" | "nouveautes";
type PriceRange = "all" | "0-1000" | "1000-2000" | "2000-3000" | "3000-plus";

interface ProductExplorerProps {
  products: Product[];
  initialCategory?: CategorySlug | "all";
  initialQuery?: string;
  initialPromo?: boolean;
  initialSort?: SortKey;
  showSearch?: boolean;
  showType?: boolean;
  showCategoryPills?: boolean;
  priorities?: number;
  emptyMessage?: string;
}

interface Option {
  value: string;
  label: string;
}

const priceOptions: Option[] = [
  { value: "all", label: "Prix" },
  { value: "0-1000", label: "Moins de 1 000 MAD" },
  { value: "1000-2000", label: "1 000 – 2 000 MAD" },
  { value: "2000-3000", label: "2 000 – 3 000 MAD" },
  { value: "3000-plus", label: "Plus de 3 000 MAD" },
];

const sortOptions: Option[] = [
  { value: "selection", label: "Trier par : Sélection" },
  { value: "popularite", label: "Trier par : Popularité" },
  { value: "prix-asc", label: "Trier par : Prix croissant" },
  { value: "prix-desc", label: "Trier par : Prix décroissant" },
  { value: "nouveautes", label: "Trier par : Nouveautés" },
];

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

interface SelectPillProps {
  ariaLabel: string;
  value: string;
  options: Option[];
  active: boolean;
  onChange: (value: string) => void;
}

function SelectPill({ ariaLabel, value, options, active, onChange }: SelectPillProps) {
  return (
    <div className="relative inline-flex">
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "cursor-pointer appearance-none rounded-full border py-gutter-sm pl-gutter-md pr-9 font-label text-label-md transition-colors",
          active
            ? "border-primary bg-primary text-on-primary"
            : "border-transparent bg-surface-container text-on-surface hover:bg-surface-muted",
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-surface text-on-surface">
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className={cn(
          "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2",
          active ? "text-on-primary" : "text-on-surface",
        )}
        aria-hidden="true"
      />
    </div>
  );
}

export function ProductExplorer({
  products,
  initialCategory = "all",
  initialQuery = "",
  initialPromo = false,
  initialSort = "selection",
  showSearch = false,
  showType = false,
  showCategoryPills = false,
  priorities = 0,
  emptyMessage,
}: ProductExplorerProps) {
  const [category, setCategory] = useState<CategorySlug | "all">(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [price, setPrice] = useState<PriceRange>("all");
  const [room, setRoom] = useState("all");
  const [finish, setFinish] = useState("all");
  const [material, setMaterial] = useState("all");
  const [promoOnly, setPromoOnly] = useState(initialPromo);
  const [sort, setSort] = useState<SortKey>(initialSort);

  const categoriesInResults = useMemo(() => {
    const present = new Set(products.map((product) => product.category));
    return (Object.keys(categoryLabels) as CategorySlug[]).filter((slug) =>
      present.has(slug),
    );
  }, [products]);

  const roomOptions = useMemo<Option[]>(() => {
    const rooms = new Set<string>();
    products.forEach((product) =>
      product.rooms.forEach((productRoom) => rooms.add(productRoom)),
    );
    return [
      { value: "all", label: "Pièce" },
      ...Array.from(rooms)
        .sort()
        .map((value) => ({ value, label: value })),
    ];
  }, [products]);

  const finishOptions = useMemo<Option[]>(() => {
    const finishes = new Set<string>();
    products.forEach((product) =>
      product.finishes.forEach((productFinish) => finishes.add(productFinish)),
    );
    return [
      { value: "all", label: "Finition" },
      ...Array.from(finishes)
        .sort()
        .map((value) => ({ value, label: value })),
    ];
  }, [products]);

  const materialOptions = useMemo<Option[]>(() => {
    const materials = new Set<string>();
    products.forEach((product) => materials.add(product.material));
    return [
      { value: "all", label: "Matériau" },
      ...Array.from(materials)
        .sort()
        .map((value) => ({ value, label: value })),
    ];
  }, [products]);

  const typeOptions = useMemo<Option[]>(
    () => [
      { value: "all", label: "Type de luminaire" },
      ...categoriesInResults.map((slug) => ({
        value: slug,
        label: categoryLabels[slug],
      })),
    ],
    [categoriesInResults],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalize(query.trim());

    const filtered = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;

      if (normalizedQuery) {
        const haystack = normalize(
          [
            product.name,
            product.subtitle,
            product.description,
            product.material,
            product.lightSource,
            categoryLabels[product.category],
            ...product.finishes,
            ...product.rooms,
          ].join(" "),
        );
        if (!haystack.includes(normalizedQuery)) return false;
      }

      if (price !== "all") {
        if (price === "0-1000" && product.price >= 1000) return false;
        if (price === "1000-2000" && (product.price < 1000 || product.price > 2000))
          return false;
        if (price === "2000-3000" && (product.price < 2000 || product.price > 3000))
          return false;
        if (price === "3000-plus" && product.price <= 3000) return false;
      }

      if (room !== "all" && !product.rooms.includes(room as (typeof product.rooms)[number]))
        return false;
      if (finish !== "all" && !product.finishes.includes(finish)) return false;
      if (material !== "all" && product.material !== material) return false;
      if (promoOnly && !product.oldPrice) return false;

      return true;
    });

    switch (sort) {
      case "popularite":
        return [...filtered].sort((a, b) => b.reviews - a.reviews);
      case "prix-asc":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "prix-desc":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "nouveautes":
        return [...filtered].sort(
          (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)),
        );
      default:
        return filtered;
    }
  }, [
    products,
    category,
    query,
    price,
    room,
    finish,
    material,
    promoOnly,
    sort,
  ]);

  const hasFilters =
    category !== "all" ||
    query.trim().length > 0 ||
    price !== "all" ||
    room !== "all" ||
    finish !== "all" ||
    material !== "all" ||
    promoOnly;

  function resetFilters() {
    setCategory("all");
    setQuery("");
    setPrice("all");
    setRoom("all");
    setFinish("all");
    setMaterial("all");
    setPromoOnly(false);
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      {showCategoryPills && (
        <nav className="flex flex-wrap items-center gap-gutter-sm" aria-label="Filtrer par catégorie">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={cn(
              "inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors",
              category === "all"
                ? "bg-primary text-on-primary"
                : "bg-surface-container text-on-surface hover:bg-surface-muted",
            )}
          >
            Tous
          </button>
          {categoriesInResults.map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => setCategory(slug)}
              aria-pressed={category === slug}
              className={cn(
                "inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors",
                category === slug
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container text-on-surface hover:bg-surface-muted",
              )}
            >
              {categoryLabels[slug]}
            </button>
          ))}
        </nav>
      )}

      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-1 flex-wrap items-center gap-gutter-sm">
          {showSearch && (
            <div className="relative flex min-w-[220px] flex-1 items-center sm:max-w-xs">
              <label htmlFor="catalog-search" className="sr-only">
                Rechercher un luminaire
              </label>
              <Search
                className="pointer-events-none absolute left-3 size-4 text-on-surface-variant"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un luminaire..."
                className="w-full rounded-full border border-outline bg-surface-container py-gutter-sm pl-9 pr-8 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Effacer la recherche"
                  className="absolute right-2 flex size-6 items-center justify-center rounded-full text-on-surface-variant hover:text-primary"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          )}

          {showType && (
            <SelectPill
              ariaLabel="Filtrer par type de luminaire"
              value={category}
              options={typeOptions}
              active={category !== "all"}
              onChange={(value) => setCategory(value as CategorySlug | "all")}
            />
          )}
          <SelectPill
            ariaLabel="Filtrer par prix"
            value={price}
            options={priceOptions}
            active={price !== "all"}
            onChange={(value) => setPrice(value as PriceRange)}
          />
          <SelectPill
            ariaLabel="Filtrer par pièce"
            value={room}
            options={roomOptions}
            active={room !== "all"}
            onChange={setRoom}
          />
          <SelectPill
            ariaLabel="Filtrer par finition"
            value={finish}
            options={finishOptions}
            active={finish !== "all"}
            onChange={setFinish}
          />
          <SelectPill
            ariaLabel="Filtrer par matériau"
            value={material}
            options={materialOptions}
            active={material !== "all"}
            onChange={setMaterial}
          />
          <button
            type="button"
            onClick={() => setPromoOnly((current) => !current)}
            aria-pressed={promoOnly}
            className={cn(
              "inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors",
              promoOnly
                ? "bg-primary text-on-primary"
                : "bg-surface-container text-on-surface hover:bg-surface-muted",
            )}
          >
            <Zap className="size-3.5" aria-hidden="true" />
            Promo
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant" aria-live="polite">
            {filteredProducts.length} luminaire
            {filteredProducts.length > 1 ? "s" : ""}
          </span>
          <SelectPill
            ariaLabel="Trier les luminaires"
            value={sort}
            options={sortOptions}
            active={sort !== "selection"}
            onChange={(value) => setSort(value as SortKey)}
          />
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full border border-outline px-gutter-md py-gutter-sm font-label text-label-md text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-gutter-md rounded-card border border-outline bg-surface-container px-gutter-lg py-section text-center">
          <Search className="size-8 text-on-surface-variant" aria-hidden="true" />
          <div>
            <p className="font-title text-title-lg text-on-surface">
              Aucun luminaire ne correspond à votre recherche
            </p>
            <p className="mt-1 max-w-md font-body text-body-sm text-on-surface-variant">
              {emptyMessage ??
                "Essayez d'élargir vos filtres ou parcourez toute notre collection de luminaires."}
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-2 font-label text-label-md text-on-primary transition-colors hover:bg-primary-hover"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < priorities}
            />
          ))}
        </div>
      )}

      <div className="mt-gutter-lg h-0.5 w-full overflow-hidden rounded-full bg-outline">
        <div className="h-full w-1/3 rounded-full bg-on-surface" />
      </div>
    </div>
  );
}
