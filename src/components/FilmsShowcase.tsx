"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { WEDDING_FILMS, type WeddingFilm } from "@/data/portfolio";

export function FilmsShowcase() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<WeddingFilm | null>(null);

  return (
    <>
      <ul className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
        {WEDDING_FILMS.map((film) => (
          <li key={film.src} className="last:odd:md:col-span-2 last:odd:md:mx-auto last:odd:md:w-2/3">
            <button
              type="button"
              className="group block w-full cursor-pointer text-left text-[#f1ebd8]"
              aria-label={`Play ${film.title}, ${film.category}, ${film.duration}`}
              onClick={() => {
                setActive(film);
                dialog.current?.showModal();
              }}
            >
              <span className="relative grid aspect-video place-items-center overflow-hidden bg-black">
                <Image
                  src={film.poster}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 48vw, 100vw"
                  className="object-cover object-[50%_38%] opacity-90 transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <span className="relative grid size-16 place-items-center rounded-full border border-white/60 bg-black/25 backdrop-blur-sm group-hover:bg-black/50">
                  <Play size={22} fill="currentColor" />
                </span>
                <span className="absolute right-4 bottom-4 bg-black/60 px-2 py-1 font-mono text-xs">{film.duration}</span>
              </span>
              <span className="mt-4 block font-serif text-4xl">{film.title}</span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#dfc798]">{film.category}</span>
            </button>
            <Link href={`/weddings/${film.slug}`}
              className="mt-4 flex justify-between border-t border-[#dfc798]/30 pt-4 font-mono text-xs tracking-widest text-[#f1ebd8] uppercase hover:text-[#dfc798]">
              <span>View album ↗</span><span>{film.count} frames</span>
            </Link>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={active?.title}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(94vw,1400px)] bg-black text-white backdrop:bg-black/90"
      >
        <div className="flex items-center justify-between px-4">
          <h3 className="font-serif text-2xl">{active?.title}</h3>
          <button type="button" aria-label="Close film" className="cursor-pointer p-3" onClick={() => dialog.current?.close()}>
            <X size={22} />
          </button>
        </div>
        {active && (
          <video
            controls
            autoPlay
            playsInline
            poster={active.poster}
            src={active.src}
            aria-label={active.title}
            className="max-h-[78dvh] w-full object-contain"
          />
        )}
      </dialog>
    </>
  );
}
