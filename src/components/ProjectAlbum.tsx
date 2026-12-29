"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

type Photo = { src: string; alt: string; width: number; height: number };

export function ProjectAlbum({ name, photos }: { name: string; photos: Photo[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const [index, setIndex] = useState<number | null>(null);
  const active = index === null ? null : photos[index];

  function step(amount: number) {
    setIndex(i => i === null ? null : (i + amount + photos.length) % photos.length);
  }

  return (
    <div className="mx-auto mt-16 max-w-[1440px]">
      <div className="mb-8 flex justify-between border-b border-[#1e2918]/20 pb-4 kg-eyebrow">
        <span>{name}</span><span>{photos.length} frames</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-5">
        {photos.map((photo, i) => (
          <button type="button" key={photo.src}
            className={`group cursor-zoom-in overflow-hidden ${photo.width > photo.height ? "w-full" : "basis-[45%] grow"}`}
            onClick={() => { setIndex(i); viewer.current?.showModal(); }}>
            <Image {...photo} alt={photo.alt} sizes="100vw" className="h-auto max-h-[90svh] w-full object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.025]" />
          </button>
        ))}
      </div>
      <dialog ref={viewer} aria-label={name} onClose={() => setIndex(null)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-[#10150e] text-[#f1ebd8] backdrop:bg-black">
        <div className="flex h-full flex-col px-3 sm:px-8">
          <div className="flex items-center justify-between py-2">
            <span className="font-serif text-2xl">{name}</span>
            <button type="button" className="cursor-pointer p-3" aria-label="Close photograph" onClick={() => viewer.current?.close()}><X /></button>
          </div>
          <div className="relative min-h-0 flex-1 touch-pan-y"
            onTouchStart={event => { startX.current = event.touches[0].clientX; }}
            onTouchEnd={event => {
              const distance = startX.current - event.changedTouches[0].clientX;
              if (Math.abs(distance) > 55) step(Math.sign(distance));
            }}>
            {active && <Image key={active.src} src={active.src} alt={active.alt} fill sizes="100vw" loading="eager" className="object-contain" />}
          </div>
          <div className="flex items-center justify-center gap-8 py-3">
            <button type="button" className="cursor-pointer p-3" aria-label="Previous photograph" onClick={() => step(-1)}><ArrowLeft /></button>
            <span aria-live="polite" className="font-mono text-xs tracking-widest">{(index ?? 0) + 1} / {photos.length}</span>
            <button type="button" className="cursor-pointer p-3" aria-label="Next photograph" onClick={() => step(1)}><ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
