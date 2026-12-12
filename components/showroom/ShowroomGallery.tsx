import Image from "next/image";
import { showroomGallery } from "@/data/showroom";

export function ShowroomGallery() {
  const [featured, ...rest] = showroomGallery;
  if (!featured) return null;

  return (
    <div className="grid gap-gutter-md md:grid-cols-12">
      <figure className="group relative aspect-[4/3] overflow-hidden rounded-card bg-surface-container md:col-span-7">
        <Image
          src={featured.src}
          alt={featured.alt}
          fill
          sizes="(max-width: 768px) 100vw, 58vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-on-surface/75 to-transparent p-gutter-lg pt-gutter-xl font-label text-label-lg text-surface">
          {featured.caption}
        </figcaption>
      </figure>

      <div className="grid grid-cols-2 gap-gutter-md md:col-span-5">
        {rest.map((image) => (
          <figure
            key={image.src}
            className="group relative aspect-square overflow-hidden rounded-card bg-surface-container"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-on-surface/75 to-transparent p-gutter-sm pt-gutter-lg font-label text-label-md text-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
