"use client";

import Link from "next/link";
import { FilmPlayer } from "./FilmPlayer";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { WEDDING_STORIES, WEDDING_FILMS, type WeddingFilm } from "@/data/portfolio";

export function FilmsShowcase({ archive = false }: { archive?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<WeddingFilm | null>(null);

  if (archive) {
    return (
      <div className="film-list">
        {WEDDING_FILMS.map((film, index) => (
          <article key={film.slug}>
            <FilmPlayer film={film} />
            <div>
              <span className="caption">0{index + 1} &nbsp; / &nbsp; {film.duration}</span>
              <h2>{film.title}</h2>
              <p>{WEDDING_STORIES.find(story => story.slug === film.slug)?.excerpt}</p>
              <Link href={`/weddings/${film.slug}`} className="text-link">{film.category} · View album ↗</Link>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <>
      <ul className="film-reel">
        {WEDDING_FILMS.map(film => (
          <li key={film.slug}>
            <button type="button" aria-label={`Play ${film.title}, ${film.category}, ${film.duration}`}
              onClick={() => { setActive(film); dialog.current?.showModal(); }}>
              <Image src={film.poster} alt="" fill sizes="(max-width: 720px) 100vw, 50vw"
                className="object-cover object-[50%_38%]" />
              <Play size={30} strokeWidth={1} />
              <span>{film.title}<small className="caption">{film.duration}</small></span>
            </button>
            <Link href={`/weddings/${film.slug}`} className="caption">Album ↗</Link>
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
