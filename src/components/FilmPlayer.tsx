"use client";

import { getImageProps } from "next/image";
import { useEffect } from "react";
import Link from "next/link";
import { Maximize2 } from "lucide-react";
import type { WeddingFilm } from "@/data/portfolio";
import { useViewportVideo } from "./useViewportVideo";
import { SoundButton } from "./SoundButton";

export function FilmPlayer({ film, expand, onError }: { film: WeddingFilm; expand?: () => void; onError?: () => void }) {
  const { videoProps, muted, toggleSound } = useViewportVideo();
  const { ref } = videoProps;
  useEffect(() => {
    const video = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const width = video.clientWidth > 720 ? 960 : 480;
      video.poster = getImageProps({ src: film.poster, alt: "", width, height: width }).props.src;
      observer.disconnect();
    }, { rootMargin: "320px" });
    observer.observe(video);
    return () => observer.disconnect();
  }, [film.poster, ref]);
  const label = `${film.title}, ${film.category}`;
  const sound = <SoundButton title={label} muted={muted} onClick={toggleSound} />;

  return (
    <div className="film-player">
      <video {...videoProps} onError={onError} controls={!expand} preload="none" src={film.src}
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
