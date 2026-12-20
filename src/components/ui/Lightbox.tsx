"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";

type LightboxProps = {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];

  const goTo = (next: number) =>
    onNavigate((next + images.length) % images.length);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goTo(index + 1);
      if (event.key === "ArrowLeft") goTo(index - 1);
      if (event.key === "Tab") {
        // Keep keyboard focus inside the modal dialog.
        const dialog = document.querySelector('[role="dialog"]');
        const focusable = dialog
          ? [...dialog.querySelectorAll<HTMLElement>("button")]
          : [];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (!dialog?.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // goTo depends on index/images.length, both captured fresh each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, images.length, onClose]);

  const controlClasses =
    "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-noir/80 text-white transition-colors hover:border-gold hover:text-gold";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery image ${index + 1} of ${images.length}: ${image.caption}`}
      className="fixed inset-0 z-[60] flex flex-col bg-noir/95 p-4 sm:p-8"
      onClick={onClose}
    >
      <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4">
        <p className="text-sm font-medium tracking-wide text-muted">
          {index + 1} / {images.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className={controlClasses}
        >
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div
        className="mx-auto flex w-full max-w-[1100px] flex-1 items-center gap-3 py-4 sm:gap-5"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous image"
          className={controlClasses}
        >
          <ChevronLeft size={24} aria-hidden="true" />
        </button>

        <figure className="flex min-w-0 flex-1 flex-col items-center gap-4">
          <div className="relative h-[62vh] w-full overflow-hidden rounded-2xl border border-line sm:h-[70vh]">
            <Image
              key={image.id}
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1100px) 100vw, 1100px"
              className="object-contain"
            />
          </div>
          <figcaption className="text-center text-sm text-muted">
            {image.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next image"
          className={controlClasses}
        >
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
