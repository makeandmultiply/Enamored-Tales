"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useAutoMotion } from "./useAutoMotion";
import { useEffect, useRef, useState } from "react";
import { WEDDING_FILMS, type WeddingFilm } from "@/data/portfolio";
import { FilmPlayer } from "./FilmPlayer";

const count = WEDDING_FILMS.length;

function Preview({ index, expand }: { index: number; expand: (film: WeddingFilm) => void }) {
  const [attempt, setAttempt] = useState(0);
  const film = WEDDING_FILMS[(index + attempt) % count];
  return (
    <FilmPlayer key={film.slug} film={film} expand={() => expand(film)}
      onError={() => { if (attempt < count - 1) setAttempt(attempt + 1); }} />
  );
}

export function FilmReel({ expand, expanded }: { expand: (film: WeddingFilm) => void; expanded: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const motion = useAutoMotion(stage);
  const [focused, setFocused] = useState(false);
  const glide = useRef(false);
  const move = useRef<(steps: number) => void>(() => {});

  useEffect(() => {
    const root = stage.current!;
    const tracks = root.querySelector(".reel-tracks")!;
    const rows = Array.from(root.querySelectorAll("ul"), row => Array.from(row.children) as HTMLElement[]);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let position = 0;
    let target = 0;
    let frame = 0;
    let last = 0;
    let pitch = 1;
    let width = 0;
    let card = 0;
    let pointer: number | null = null;
    let start = 0;
    let origin = 0;
    let dragged = false;
    let snapTimer: number | undefined;
    let compact = false;
    let single = false;

    function draw() {
      // Reverse the second sequence and stagger it by half a loop.
      rows.forEach((row, line) => row.forEach((slide, index) => {
        const slot = line ? (single ? Math.ceil(count / 2) : count / 2) - index - position
          : index + position - (compact && !single ? .5 : 0);
        const x = (slot - Math.round(slot / count) * count) * pitch;
        slide.style.transform = `translate3d(${x}px,0,0)`;
        const hidden = Math.abs(x) >= (width + card) / 2;
        if (slide.inert !== hidden) slide.inert = hidden;
      }));
    }

    function resize() {
      compact = window.matchMedia("(max-width: 1024px)").matches;
      single = window.matchMedia("(max-width: 720px)").matches;
      if (compact && !glide.current) position = target = Math.round(target);
      width = root.clientWidth;
      card = rows[0][0].getBoundingClientRect().width;
      pitch = card + parseFloat(getComputedStyle(tracks).rowGap);
      draw();
    }

    function animate(now: number) {
      const dt = Math.min(50, now - last);
      last = now;
      if (glide.current && pointer === null) {
        // Move one card every 24 seconds without disturbing manual easing.
        const drift = dt / 24000;
        target -= drift;
        position -= drift;
      }
      position += (target - position) * (1 - Math.exp(-dt / (pointer === null ? 105 : 32)));
      if (reduced.matches || Math.abs(position - target) * pitch < .25) position = target;
      draw();
      frame = position === target && !glide.current ? 0 : requestAnimationFrame(animate);
    }

    move.current = steps => {
      target += steps;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };

    function snap() {
      move.current(Math.round(target) - target);
    }

    function wheel(event: WheelEvent) {
      if (event.ctrlKey) return;
      const dx = event.deltaX || (event.shiftKey ? event.deltaY : 0);
      if (!dx || (!event.shiftKey && Math.abs(dx) < Math.abs(event.deltaY))) return;
      event.preventDefault();
      event.stopPropagation();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? pitch : 1;
      move.current(dx * unit / pitch);
      if (compact) {
        window.clearTimeout(snapTimer);
        snapTimer = window.setTimeout(snap, 140);
      }
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      window.clearTimeout(snapTimer);
      pointer = event.pointerId;
      dragged = false;
      start = event.clientX;
      origin = position;
    }

    function drag(event: PointerEvent) {
      if (pointer !== event.pointerId) return;
      const dx = event.clientX - start;
      if (!dragged && Math.abs(dx) < 6) return;
      dragged = true;
      root.setPointerCapture(event.pointerId);
      move.current(origin + dx / pitch - target);
    }

    function release(event: PointerEvent) {
      if (event.pointerId !== pointer) return;
      pointer = null;
      if (compact && dragged) {
        const distance = target - origin;
        if (Math.abs(distance) > .16 && Math.abs(distance) < .5) {
          target = Math.round(origin) + Math.sign(distance);
        }
        snap();
      }
    }

    function preventDragClick(event: MouseEvent) {
      if (dragged && event.detail) {
        event.preventDefault();
        event.stopPropagation();
        dragged = false;
      }
    }

    const observer = new ResizeObserver(resize);
    observer.observe(root);
    resize();
    const controller = new AbortController();
    const { signal } = controller;
    root.addEventListener("wheel", wheel, { passive: false, signal });
    root.addEventListener("pointerdown", down, { signal });
    root.addEventListener("pointermove", drag, { signal });
    window.addEventListener("pointerup", release, { signal });
    window.addEventListener("pointercancel", release, { signal });
    root.addEventListener("click", preventDragClick, { capture: true, signal });
    return () => {
      controller.abort();
      window.clearTimeout(snapTimer);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    glide.current = motion.running && !expanded && !focused;
    if (glide.current) move.current(0);
  }, [motion.running, expanded, focused]);

  return (
    <div className="reel-stage" ref={stage}
      onDragStart={event => event.preventDefault()}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move.current(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className="reel-tracks" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        {[0, 1].map(line => (
          <ul className="film-reel" key={line} aria-label={`Films row ${line + 1}`}>
            {WEDDING_FILMS.map((film, index) => (
              <li key={film.slug}><Preview index={index} expand={expand} /></li>
            ))}
          </ul>
        ))}
      </div>
      <div className="reel-navigation">
        <button onClick={() => move.current(-1)} aria-label="Slide films left"><ArrowLeft size={20} /></button>
        <button aria-label={motion.enabled ? "Pause film movement" : "Play film movement"} onClick={motion.toggle}>
          {motion.enabled ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button onClick={() => move.current(1)} aria-label="Slide films right"><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}
