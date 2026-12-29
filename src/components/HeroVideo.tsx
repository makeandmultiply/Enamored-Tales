"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const portraitScreen = "(max-aspect-ratio: 3/4)";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const enabled = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current!;
    if (window.matchMedia(portraitScreen).matches) {
      player.poster = "/images/hero-mobile.jpg";
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    enabled.current = !motion.matches;
    let visible = false;

    function sync() {
      if (enabled.current && visible && !document.hidden) {
        player.play().catch(() => setPlaying(false));
      } else {
        player.pause();
      }
    }

    function preferenceChanged() {
      enabled.current = !motion.matches;
      sync();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(player);
    motion.addEventListener("change", preferenceChanged);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", preferenceChanged);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <>
      <video
        ref={video}
        muted
        loop
        playsInline
        aria-hidden="true"
        preload="none"
        poster="/images/hero-film.jpg?v=2"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source media={portraitScreen} src="/videos/hero-mobile.mp4" type="video/mp4" />
        <source media="(max-width: 1440px)" src="/videos/hero-compact.mp4" type="video/mp4" />
        <source src="/videos/hero.mp4?v=2" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => {
          const player = video.current!;
          enabled.current = player.paused;
          if (player.paused) player.play().catch(() => setPlaying(false));
          else player.pause();
        }}
        data-playing={playing}
        aria-label={playing ? "Pause background film" : "Play background film"}
        className="absolute bottom-5 right-5 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-white/60 bg-black/25 text-white backdrop-blur-sm hover:bg-black/50 sm:bottom-9 sm:right-10"
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </>
  );
}
