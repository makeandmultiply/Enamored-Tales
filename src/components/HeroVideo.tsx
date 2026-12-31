"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { SoundButton } from "./SoundButton";
import { useViewportVideo } from "./useViewportVideo";

const portraitScreen = "(max-aspect-ratio: 3/4)";

export function HeroVideo() {
  const { videoProps, playing, togglePlayback, muted, toggleSound } = useViewportVideo();

  return (
    <>
      <video {...videoProps} onLoadedData={event => { event.currentTarget.dataset.ready = "true"; }} aria-hidden="true" preload="none"
        className="absolute inset-0 h-full w-full object-cover">
        <source media={portraitScreen} src="/videos/hero-portrait.mp4?v=1" type="video/mp4" />
        <source media="(max-width: 1440px)" src="/videos/hero-compact.mp4?v=3" type="video/mp4" />
        <source src="/videos/hero.mp4?v=3" type="video/mp4" />
      </video>
      <picture className="hero-poster">
        <source media={portraitScreen} srcSet="/images/hero-mobile.jpg" />
        <Image src="/images/hero-film.jpg" alt="" fill sizes="100vw" className="object-cover"
          loading="eager" fetchPriority="high" />
      </picture>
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
