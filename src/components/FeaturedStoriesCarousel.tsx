"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useAutoMotion } from "./useAutoMotion";
import { WEDDING_STORIES } from "@/data/portfolio";

const featured = [
  ["akshata-mandar-wedding", "50% 16%"],
  ["saurabh-pradnya", "55% 17%"],
  ["ujwala-madhur", "50% 4%"],
  ["by-the-sea", "50% 20%"],
].map(
  ([slug, focus]) => ({ ...WEDDING_STORIES.find(story => story.slug === slug)!, focus })
);

export function FeaturedStoriesCarousel() {
  const stage = useRef<HTMLDivElement>(null);
  const motion = useAutoMotion(stage);
  const [reading, setReading] = useState(false);
  const [{ index, previous, direction }, setSlide] = useState({ index: 0, previous: -1, direction: 1 });
  const story = featured[index];

  useEffect(() => {
    if (!motion.running || reading) return;
    const timer = window.setTimeout(() => step(1), 9000);
    return () => window.clearTimeout(timer);
  }, [motion.running, reading, index]);

  function step(direction: number) {
    setReading(false);
    setSlide(({ index }) => ({
      previous: index, direction, index: (index + direction + featured.length) % featured.length,
    }));
  }

  useEffect(() => {
    const root = stage.current!;
    let lastWheel = -Infinity;
    let distance = 0;
    let consumed = false;
    let start: { id: number; x: number; y: number } | null = null;

    function wheel(event: WheelEvent) {
      if (event.ctrlKey) return;
      const dx = event.deltaX || (event.shiftKey ? event.deltaY : 0);
      if (!dx || (!event.shiftKey && Math.abs(dx) <= Math.abs(event.deltaY))) return;
      event.preventDefault();
      event.stopPropagation();
      // Trackpad momentum belongs to the same gesture until the input goes quiet.
      if (event.timeStamp - lastWheel > 260) {
        consumed = false;
        distance = 0;
      }
      lastWheel = event.timeStamp;
      if (consumed) return;
      distance += dx * (event.deltaMode === 0 ? 1 : event.deltaMode === 1 ? 16 : root.clientWidth);
      if (Math.abs(distance) >= 24) {
        consumed = true;
        step(Math.sign(distance));
      }
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("button,a")) return;
      start = { id: event.pointerId, x: event.clientX, y: event.clientY };
      root.setPointerCapture(event.pointerId);
    }

    function release(event: PointerEvent) {
      if (start?.id !== event.pointerId) return;
      const dx = start.x - event.clientX;
      const dy = start.y - event.clientY;
      start = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) step(Math.sign(dx));
    }

    function cancel() { start = null; }
    const controller = new AbortController();
    const { signal } = controller;
    root.addEventListener("wheel", wheel, { passive: false, signal });
    root.addEventListener("pointerdown", down, { signal });
    root.addEventListener("pointerup", release, { signal });
    root.addEventListener("pointercancel", cancel, { signal });
    return () => controller.abort();
  }, []);

  return (
    <section className="paper-surface">
      <div className="chapter">
        <div>
          <h2>Featured <em>stories.</em></h2>
          <p>From a quiet walk under the trees to the moment the garlands go on, spend a little time with each couple.</p>
        </div>
        <Link href="/weddings" className="outline-link">View all stories</Link>
      </div>
      <div className="feature-stage" ref={stage} aria-live={motion.enabled ? "off" : "polite"}
        data-direction={direction > 0 ? "next" : "previous"}
        onDragStart={event => event.preventDefault()}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          if (!event.repeat) step(event.key === "ArrowRight" ? 1 : -1);
        }}>
        {featured.map((item, i) => (
          <div key={item.slug} aria-hidden={i !== index}
            className="feature-photo" data-project={item.slug}
            data-state={i === index ? (previous < 0 ? "initial" : "enter") : i === previous ? "exit" : "hidden"}>
            <Image src={item.coverImage} alt={item.coverAlt} fill sizes="(max-width: 1024px) 100vw, 76vw"
              className="object-cover" style={{objectPosition: item.focus}} />
          </div>
        ))}
        <div className="feature-copy" key={story.slug}
          onFocus={() => setReading(true)} onBlur={() => setReading(false)}>
          <span className="caption">{story.tag}</span>
          <h3>{story.couple}</h3>
          <p>{story.excerpt}</p>
          <Link href={`/weddings/${story.slug}`} className="outline-link">View the story</Link>
        </div>
        <div className="feature-controls">
          <button aria-label="Previous featured story" onClick={() => step(-1)}><ArrowLeft /></button>
          <button aria-label={motion.enabled ? "Pause slideshow" : "Play slideshow"} onClick={motion.toggle}>
            {motion.enabled ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button aria-label="Next featured story" onClick={() => step(1)}><ArrowRight /></button>
          <span>0{index + 1} / 0{featured.length}</span>
        </div>
      </div>
    </section>
  );
}
