"use client";

import Link from "next/link";
import { Maximize2 } from "lucide-react";
import type { WeddingFilm } from "@/data/portfolio";
import { useViewportVideo } from "./useViewportVideo";
import { SoundButton } from "./SoundButton";

export function FilmPlayer({ film, expand, onError }: { film: WeddingFilm; expand?: () => void; onError?: () => void }) {
  const { videoProps, muted, toggleSound } = useViewportVideo();
  const label = `${film.title}, ${film.category}`;
  const sound = <SoundButton title={label} muted={muted} onClick={toggleSound} />;

  return (
    <div className="film-player">
      <video {...videoProps} onError={onError} controls={!expand} preload="none" poster={film.poster} src={film.src}
        aria-label={label} controlsList="nodownload" />
      {expand && (
        <>
          <button type="button" className="expand-film" aria-label={`Expand ${label}`} onClick={expand}>
            <Maximize2 size={18} />
          </button>
          {sound}
        </>
      )}
      <div className="film-caption">
        <div className="film-title">
          <span>{film.title}</span>
          {!expand && sound}
        </div>
        {expand && <div className="caption flex justify-between">
          <span>{film.duration}</span>
          <Link href={`/weddings/${film.slug}`}>Album ↗</Link>
        </div>}
      </div>
    </div>
  );
}
