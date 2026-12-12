import { Star } from "lucide-react";
import { cn } from "@/lib/format";

interface StarsProps {
  reviews?: number;
  rating?: number;
  size?: "sm" | "md";
  className?: string;
}

export function Stars({ reviews, size = "md", className }: StarsProps) {
  return (
    <div
      className={cn("flex items-center gap-gutter-xs text-star", className)}
      aria-label={`Note de 5 sur 5${reviews ? `, ${reviews} avis` : ""}`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "fill-current",
            size === "sm" ? "size-3.5" : "size-4",
          )}
          aria-hidden="true"
        />
      ))}
      {typeof reviews === "number" && (
        <span className="ml-1 font-body text-body-sm text-on-surface-variant">
          ({reviews})
        </span>
      )}
    </div>
  );
}
