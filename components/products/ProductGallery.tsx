"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/format";

interface ProductGalleryProps {
  images: string[];
  name: string;
  badge?: string;
}

const thumbLabels = ["Vue studio", "Détail", "Mise en scène", "Ambiance"];

export function ProductGallery({ images, name, badge }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="relative aspect-square overflow-hidden rounded-card bg-surface-container">
        {badge && (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-accent px-gutter-sm py-1 font-label text-label-sm text-on-accent">
            {badge}
          </span>
        )}
        <Image
          key={activeImage}
          src={activeImage}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-6"
        />
      </div>

      <div className="grid grid-cols-4 gap-gutter-md">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Voir ${thumbLabels[index] ?? `l'image ${index + 1}`} de ${name}`}
            aria-pressed={activeIndex === index}
            className={cn(
              "aspect-square overflow-hidden rounded-input border-2 bg-surface-container transition-colors",
              activeIndex === index
                ? "border-primary"
                : "border-outline hover:border-primary",
            )}
          >
            <Image
              src={image}
              alt=""
              width={240}
              height={240}
              className="size-full object-contain p-1"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
