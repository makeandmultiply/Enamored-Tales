"use client";

import Link from "next/link";
import { FilmPlayer } from "./FilmPlayer";
import { X } from "lucide-react";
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
              <h2>{WEDDING_STORIES.find(story => story.slug === film.slug)?.title}</h2>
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
            <FilmPlayer film={film} expand={() => {
              setActive(film);
              dialog.current?.showModal();
            }} />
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
        <button type="button" aria-label="Close film" className="ml-auto block p-3" onClick={() => dialog.current?.close()}>
          <X size={22} />
        </button>
        {active && <FilmPlayer film={active} />}
      </dialog>
    </>
  );
}
