"use client";

import { Pause, Play } from "lucide-react";
import { useEffect } from "react";
import { SoundButton } from "./SoundButton";
import { useViewportVideo } from "./useViewportVideo";

const portraitScreen = "(max-aspect-ratio: 3/4)";

export function HeroVideo() {
  const { videoProps, playing, togglePlayback, muted, toggleSound } = useViewportVideo();
  const { ref } = videoProps;
  useEffect(() => {
    if (window.matchMedia(portraitScreen).matches) {
      ref.current!.poster = "/images/hero-mobile.jpg";
    }
  }, [ref]);

  return (
    <>
      <video {...videoProps} aria-hidden="true" preload="none" poster="/images/hero-film.jpg?v=2"
        className="absolute inset-0 h-full w-full object-cover">
        <source media={portraitScreen} src="/videos/hero-mobile.mp4?v=3" type="video/mp4" />
        <source media="(max-width: 1440px)" src="/videos/hero-compact.mp4?v=3" type="video/mp4" />
        <source src="/videos/hero.mp4?v=3" type="video/mp4" />
      </video>
      <div className="hero-media">
        <button type="button" onClick={togglePlayback}
          aria-label={playing ? "Pause background film" : "Play background film"}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <SoundButton title="background film" muted={muted} onClick={toggleSound} />
      </div>
    </>
  );
}
