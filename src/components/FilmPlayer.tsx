"use client";

import { useEffect, useRef } from "react";
import type { WeddingFilm } from "@/data/portfolio";

export function FilmPlayer({ film }: { film: WeddingFilm }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={player} controls playsInline preload="none" poster={film.poster} src={film.src}
      aria-label={film.title} className="block max-h-[82svh] w-full aspect-video bg-black object-contain" />
  );
}
