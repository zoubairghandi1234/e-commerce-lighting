"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { categories } from "@/data/categories";
import { cn } from "@/lib/format";

const catalogPaths = new Set([
  "/luminaires",
  "/lustres",
  "/suspensions",
  "/appliques-murales",
  "/lampes-lampadaires",
]);

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totals, openCart, ready } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const categoriesRef = useRef<HTMLDetailsElement>(null);

  const isCatalog = catalogPaths.has(pathname);
  const isSticky =
    pathname === "/" ||
    pathname.startsWith("/produits/") ||
    pathname === "/commande";
  const showUtility = !isCatalog;

  useEffect(() => {
    categoriesRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  function closeMobile() {
    setMobileOpen(false);
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    setMobileOpen(false);
    router.push(value ? `/luminaires?q=${encodeURIComponent(value)}` : "/luminaires");
  }

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <>
      {showUtility && (
        <div className="bg-primary text-on-primary">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-sm px-page-margin py-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              <span className="font-body text-body-sm">
                Showroom Casablanca • Livraison partout au Maroc
              </span>
            </div>
            <div className="hidden items-center gap-gutter-sm md:flex">
              <span className="font-body text-body-sm">
                Jusqu&apos;à -30% sur les suspensions design
              </span>
              <span className="text-on-primary opacity-60" aria-hidden="true">
                •
              </span>
              <Link
                href="/luminaires?promo=1"
                className="font-label text-label-md text-accent underline underline-offset-4 hover:opacity-90"
              >
                Découvrir
              </Link>
            </div>
            <div className="hidden items-center gap-gutter-xs sm:flex">
              <span className="font-label text-label-md">FR | MAD</span>
            </div>
          </div>
        </div>
      )}

      <header
        className={cn(
          "z-30 border-b border-outline bg-surface",
          isSticky && "sticky top-0",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-gutter-lg px-page-margin py-gutter-md">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="Coral Bay Lighting — Accueil"
          >
            <Image
              src="/images/logo-coral-bay.png"
              alt="Coral Bay Lighting"
              width={1600}
              height={581}
              priority
              className="h-14 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          <nav
            className="hidden items-center gap-gutter-lg lg:flex"
            aria-label="Navigation principale"
          >
            <details ref={categoriesRef} className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-gutter-xs font-label text-label-lg text-on-surface transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                <span>Catégories</span>
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="absolute left-0 top-full z-40 pt-3">
                <div className="w-64 rounded-card border border-outline bg-surface p-gutter-sm shadow-xl">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={category.href}
                      className="flex items-center justify-between rounded-input px-gutter-sm py-2 font-label text-label-md text-on-surface transition-colors hover:bg-primary-container hover:text-primary"
                    >
                      <span>{category.name}</span>
                      <span className="font-mono text-mono-md text-on-surface-variant">
                        {String(category.slug.length).padStart(2, "0")}
                      </span>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-outline pt-1">
                    <Link
                      href="/luminaires"
                      className="flex items-center justify-between rounded-input px-gutter-sm py-2 font-label text-label-md text-primary transition-colors hover:bg-primary-container"
                    >
                      Tous nos luminaires
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </details>

            {categories.map((category) => (
              <Link
                key={category.slug}
                href={category.href}
                aria-current={isActive(category.href) ? "page" : undefined}
                className={cn(
                  "font-label text-label-lg transition-colors hover:text-primary",
                  isActive(category.href)
                    ? "font-bold text-primary"
                    : "text-on-surface",
                )}
              >
                {category.slug === "appliques-murales" ? "Appliques" : category.shortName}
              </Link>
            ))}

            <Link
              href="/luminaires?tri=nouveautes"
              className="font-label text-label-lg text-on-surface transition-colors hover:text-primary"
            >
              Nouveautés
            </Link>
            <Link
              href="/#showroom"
              className="whitespace-nowrap font-label text-label-lg text-on-surface transition-colors hover:text-primary"
            >
              Showroom
            </Link>
          </nav>

          <div className="flex max-w-md flex-1 items-center justify-end gap-gutter-md">
            <form
              onSubmit={submitSearch}
              role="search"
              className="relative hidden w-full max-w-xs items-center sm:flex"
            >
              <label htmlFor="header-search" className="sr-only">
                Rechercher un luminaire
              </label>
              <input
                id="header-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un luminaire..."
                className="w-full rounded-full border border-outline bg-surface-container py-gutter-sm pl-gutter-md pr-10 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                aria-label="Lancer la recherche"
                className="absolute right-2 flex size-7 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:text-primary"
              >
                <Search className="size-5" />
              </button>
            </form>

            <Link
              href="/compte"
              className={cn(
                "inline-flex items-center gap-gutter-xs whitespace-nowrap font-label text-label-lg transition-colors hover:text-primary",
                isActive("/compte") ? "font-bold text-primary" : "text-on-surface",
              )}
            >
              <User className="size-5" aria-hidden="true" />
              <span className="hidden md:inline">Compte</span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-gutter-xs whitespace-nowrap font-label text-label-lg text-on-surface transition-colors hover:text-primary"
              aria-label={`Ouvrir le panier${
                ready && totals.itemCount > 0 ? ` (${totals.itemCount} articles)` : ""
              }`}
            >
              <ShoppingCart className="size-5" aria-hidden="true" />
              <span className="hidden md:inline">Panier</span>
              {ready && totals.itemCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 font-label text-label-sm tabular-nums text-on-primary">
                  {totals.itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:border-primary hover:text-primary lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="drawer-scrim absolute inset-0 bg-on-surface/40"
            aria-label="Fermer le menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="drawer-panel absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-surface p-gutter-lg">
            <div className="flex items-center justify-between">
              <Image
                src="/images/logo-coral-bay.png"
                alt="Coral Bay Lighting"
                width={1600}
                height={581}
                className="h-12 w-auto object-contain mix-blend-multiply"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex size-9 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:border-primary hover:text-primary"
                aria-label="Fermer le menu"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={submitSearch} role="search" className="relative mt-gutter-lg">
              <label htmlFor="mobile-search" className="sr-only">
                Rechercher un luminaire
              </label>
              <input
                id="mobile-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un luminaire..."
                className="w-full rounded-full border border-outline bg-surface-container py-gutter-sm pl-gutter-md pr-10 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                aria-label="Lancer la recherche"
                className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-on-surface-variant"
              >
                <Search className="size-5" />
              </button>
            </form>

            <nav className="mt-gutter-lg flex flex-col gap-1" aria-label="Navigation mobile">
              <p className="mb-1 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                Catégories
              </p>
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={category.href}
                  onClick={closeMobile}
                  className="rounded-input px-gutter-sm py-2 font-title text-title-md text-on-surface transition-colors hover:bg-surface-container hover:text-primary"
                >
                  {category.name}
                </Link>
              ))}
              <Link
                href="/luminaires"
                onClick={closeMobile}
                className="rounded-input px-gutter-sm py-2 font-title text-title-md text-on-surface transition-colors hover:bg-surface-container hover:text-primary"
              >
                Tous nos luminaires
              </Link>
              <Link
                href="/luminaires?tri=nouveautes"
                onClick={closeMobile}
                className="rounded-input px-gutter-sm py-2 font-title text-title-md text-on-surface transition-colors hover:bg-surface-container hover:text-primary"
              >
                Nouveautés
              </Link>
              <Link
                href="/#showroom"
                onClick={closeMobile}
                className="rounded-input px-gutter-sm py-2 font-title text-title-md text-on-surface transition-colors hover:bg-surface-container hover:text-primary"
              >
                Showroom Casablanca
              </Link>
            </nav>

            <div className="mt-gutter-lg flex flex-col gap-2 border-t border-outline pt-gutter-lg">
              <Link
                href="/compte"
                onClick={closeMobile}
                className="inline-flex items-center gap-2 rounded-input px-gutter-sm py-2 font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                <User className="size-5" />
                Mon compte
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="inline-flex items-center gap-2 rounded-input px-gutter-sm py-2 text-left font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                <ShoppingCart className="size-5" />
                Panier
                {ready && totals.itemCount > 0 && (
                  <span className="ml-auto inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 font-label text-label-sm tabular-nums text-on-primary">
                    {totals.itemCount}
                  </span>
                )}
              </button>
            </div>

            <p className="mt-auto pt-gutter-lg font-body text-body-sm text-on-surface-variant">
              142 Bd d&apos;Anfa, Racine, Casablanca
              <br />
              <a href="tel:+212522394810" className="text-primary">
                +212 522 39 48 10
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
