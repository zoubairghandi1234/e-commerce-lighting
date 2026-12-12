"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/components/products/WishlistProvider";
import { cn } from "@/lib/format";

interface WishlistButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

export function WishlistButton({
  productId,
  productName,
  className,
}: WishlistButtonProps) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const active = isFavorite(productId);

  return (
    <button
      type="button"
      aria-label={
        active
          ? `Retirer ${productName} des favoris`
          : `Ajouter ${productName} aux favoris`
      }
      aria-pressed={active}
      onClick={() => toggleFavorite(productId)}
      className={cn(
        "z-10 flex size-8 items-center justify-center rounded-full border border-outline bg-surface text-on-surface transition-colors hover:border-primary hover:text-primary",
        active && "border-primary text-primary",
        className,
      )}
    >
      <Heart
        className={cn("size-4", active && "fill-current")}
        aria-hidden="true"
      />
    </button>
  );
}
