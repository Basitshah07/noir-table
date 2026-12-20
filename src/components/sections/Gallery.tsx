"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import { galleryImages } from "@/data/gallery";

const sizeClasses = {
  wide: "col-span-2",
  tall: "row-span-2",
  standard: "",
} as const;

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    triggerRef.current?.focus();
  };

  return (
    <section id="gallery" className="bg-noir py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments at the Table"
          description="The room, the kitchen and the plates — a look inside NOIR TABLE. Select any photo to view it larger."
        />

        <ul className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[220px] sm:gap-5 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <li key={image.id} className={sizeClasses[image.size]}>
              <button
                type="button"
                onClick={(event) => openLightbox(index, event.currentTarget)}
                aria-label={`View larger: ${image.caption}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-line text-left transition-colors duration-300 hover:border-gold/60"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-noir/80 px-4 py-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-xs leading-snug font-medium text-white sm:text-sm">
                    {image.caption}
                  </span>
                  <Expand
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-gold"
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
