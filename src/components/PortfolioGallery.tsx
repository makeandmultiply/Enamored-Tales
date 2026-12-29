"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/portfolio";

interface PortfolioGalleryProps {
  initialCategory?: GalleryCategory;
}

export function PortfolioGallery({
  initialCategory = "All",
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>(initialCategory);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    return activeCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const activePhoto: GalleryPhoto | null =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div>
      {/* Filter Tabs matching kissago.in kg-filters */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const selected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                selected
                  ? "bg-[#1e2918] text-[#f1ebd8] border-[#1e2918]"
                  : "bg-transparent text-[#1e2918] border-[#1e2918]/20 hover:border-[#1e2918]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Dense Editorial Grid matching kissago.in kg-grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
        {filteredPhotos.map((photo, index) => {
          const isWide =
            activeCategory === "All" && photo.wide;
          return (
            <figure
              key={photo.id}
              className={`group relative overflow-hidden bg-[#1e2918]/10 ${
                isWide
                  ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto"
                  : "aspect-[4/5]"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Inspect ${photo.title}`}
                className="relative w-full h-full block cursor-zoom-in focus:outline-none"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, 33vw"
                  }
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-[#141c10]/0 group-hover:bg-[#141c10]/35 transition-colors duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-[#141c10]/85 via-[#141c10]/40 to-transparent text-left">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#dfc798]">
                    {photo.category}
                  </p>
                  <p className="font-serif text-2xl text-[#f1ebd8] mt-0.5">
                    {photo.couple}
                  </p>
                </div>
              </button>
            </figure>
          );
        })}
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[90] bg-[#141c10]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-6xl bg-[#f1ebd8] text-[#1e2918] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#f1ebd8]/90 border border-[#1e2918]/20 flex items-center justify-center text-[#1e2918] hover:bg-[#1e2918] hover:text-[#f1ebd8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="lg:col-span-8 relative bg-[#141c10] min-h-[320px] sm:min-h-[480px] lg:min-h-[600px]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-contain"
                priority
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#141c10]/65 backdrop-blur-md text-[#f1ebd8] border border-[#dfc798]/35 flex items-center justify-center hover:bg-[#dfc798] hover:text-[#141c10] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#141c10]/65 backdrop-blur-md text-[#f1ebd8] border border-[#dfc798]/35 flex items-center justify-center hover:bg-[#dfc798] hover:text-[#141c10] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div data-lenis-prevent className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between paper-surface overflow-y-auto">
              <div className="space-y-4 pt-4 lg:pt-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4c6244] block">
                  {activePhoto.category}
                </span>
                <h3 className="font-serif text-3xl text-[#1e2918] leading-tight">
                  {activePhoto.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1e2918]/75">
                  {activePhoto.couple}
                </p>
                <div className="h-px bg-[#1e2918]/15" />
                <p className="text-sm text-[#1e2918]/80 leading-relaxed">
                  {activePhoto.storyNote}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-[#1e2918]/15 flex items-center justify-between font-mono text-[11px] text-[#1e2918]/65">
                <Link href={`/weddings/${activePhoto.slug}`} className="underline">View full project →</Link>
                <span>
                  {selectedIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
