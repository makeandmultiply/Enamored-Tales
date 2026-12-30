"use client";

import Link from "next/link";
import { Maximize2, Play, Pause } from "lucide-react";
import type { WeddingFilm } from "@/data/portfolio";
import { useViewportVideo } from "./useViewportVideo";
import { SoundButton } from "./SoundButton";

export function FilmPlayer({ film, expand, onError }: { film: WeddingFilm; expand?: () => void; onError?: () => void }) {
  const { videoProps, muted, toggleSound, playing, togglePlayback } = useViewportVideo();
  const label = `${film.title}, ${film.category}`;

  return (
    <div className="film-player">
      <video {...videoProps} onError={onError} controls={!expand} preload="none" poster={film.poster} src={film.src}
        aria-label={label} controlsList="nodownload" />
      {expand && (
        <>
          <button type="button" className="expand-film" aria-label={`Expand ${label}`} onClick={expand}>
            <Maximize2 size={18} />
          </button>
          <button type="button" className="preview-play" onClick={togglePlayback}
            aria-label={`${playing ? "Pause" : "Play"} ${label}`}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </>
      )}
      <div className="film-caption">
        <div className="film-title">
          <span>{film.title}</span>
          <SoundButton title={label} muted={muted} onClick={toggleSound} />
        </div>
        {expand && <div className="caption flex justify-between">
          <span>{film.duration}</span>
          <Link href={`/weddings/${film.slug}`}>Album ↗</Link>
        </div>}
      </div>
    </div>
  );
}
