"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/portfolio";

export function HomeFolioWall() {
  const tiles = GALLERY_PHOTOS.filter((photo) => ["0-0", "2-2", "4-0", "7-3", "8-0", "5-0"].includes(photo.id));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((p) =>
          p === null ? null : (p - 1 + tiles.length) % tiles.length
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((p) => (p === null ? null : (p + 1) % tiles.length));
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, tiles.length]);

  const active = selectedIndex !== null ? tiles[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1 sm:gap-1.5 mt-14 -mx-5 sm:-mx-12">
        {tiles.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Inspect ${photo.title}`}
            className="group relative aspect-[3/4] overflow-hidden bg-[#1e2918]/10 cursor-zoom-in focus:outline-none"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#1e2918]/0 group-hover:bg-[#1e2918]/25 transition-colors duration-500" />
          </button>
        ))}
      </div>

      {active && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[90] bg-[#141c10]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full h-[80vh] bg-[#141c10] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 w-10 h-10 bg-[#141c10]/80 border border-[#dfc798]/40 text-[#f1ebd8] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (selectedIndex - 1 + tiles.length) % tiles.length
                )
              }
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#141c10]/80 border border-[#dfc798]/40 text-[#f1ebd8] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex + 1) % tiles.length)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#141c10]/80 border border-[#dfc798]/40 text-[#f1ebd8] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="font-serif text-xl text-[#f1ebd8]">
                {active.couple} &mdash; {active.category}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
