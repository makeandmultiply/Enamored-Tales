"use client";

import { useEffect, useRef, useState } from "react";

function muteOthers(current: HTMLVideoElement) {
  document.querySelectorAll("video").forEach(video => {
    if (video !== current && !video.muted) video.muted = true;
  });
}

export function useViewportVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const slide = video.closest("li");
    let visible = false;

    function sync() {
      const covered = !video.closest("dialog") && document.querySelector("dialog[open]");
      if (!visible || slide?.inert || document.hidden || covered) {
        video.pause();
        video.muted = true;
      } else if (!motion.matches) {
        video.play().catch(() => setPlaying(false));
      }
    }

    function onPreferenceChange() {
      if (motion.matches) video.pause();
      else sync();
    }

    function onDialog(event: Event) {
      if (event.target instanceof HTMLDialogElement) sync();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      sync();
    }, { threshold: 0.2 });
    observer.observe(video);
    const selection = new MutationObserver(sync);
    if (slide) selection.observe(slide, { attributeFilter: ["inert"] });
    motion.addEventListener("change", onPreferenceChange);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("toggle", onDialog, true);
    return () => {
      observer.disconnect();
      selection.disconnect();
      motion.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("toggle", onDialog, true);
      video.pause();
    };
  }, []);

  function toggleSound() {
    const video = ref.current!;
    if (video.muted || video.volume === 0) {
      muteOthers(video);
      if (!video.volume) video.volume = 1;
      video.muted = false;
      if (video.paused) video.play().catch(() => setPlaying(false));
    } else {
      video.muted = true;
    }
  }

  function togglePlayback() {
    const video = ref.current!;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  const videoProps = {
    ref, muted, playsInline: true, loop: true,
    onPlaying: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onVolumeChange: () => {
      const video = ref.current;
      if (!video) return;
      if (!video.muted && video.volume > 0) muteOthers(video);
      setMuted(video.muted || video.volume === 0);
    },
  };

  return { videoProps, muted, playing, toggleSound, togglePlayback };
}
