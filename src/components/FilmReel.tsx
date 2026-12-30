"use client";

import Lenis from "lenis";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WEDDING_FILMS, type WeddingFilm } from "@/data/portfolio";
import { FilmPlayer } from "./FilmPlayer";

const count = WEDDING_FILMS.length;

export function FilmReel({ expand }: { expand: (film: WeddingFilm) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const root = stage.current!;
    const pin = root.firstElementChild as HTMLElement;
    const slides = Array.from(root.querySelectorAll("li"));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let selected = -1;
    let previous = -1;

    function update() {

      if (motion.matches) {
        root.removeAttribute("data-loop");
        for (const slide of slides) {
          slide.inert = false;
          slide.style.removeProperty("transform");
        }
        previous = -1;
        return;
      }
      if (!root.hasAttribute("data-loop")) root.setAttribute("data-loop", "");
      const range = root.offsetHeight - pin.offsetHeight;
      const start = parseFloat(getComputedStyle(pin).top);
      const progress = Math.max(0, Math.min(1, (start - root.getBoundingClientRect().top) / range));
      if (progress === previous) return;
      previous = progress;

      // Hold each film briefly at centre, then ease it into the next slot.
      const position = progress * count;
      const step = Math.floor(position);
      const t = Math.max(0, Math.min(1, (position - step - 0.18) / 0.64));
      const offset = step + t * t * (3 - 2 * t);
      const active = Math.round(offset) % count;
      if (active !== selected) {
        selected = active;
        setCurrent(active);
      }
      slides.forEach((slide, index) => {
        // Wrap only outside the viewport. Each project keeps one player.
        const x = index - offset;
        const distance = x - Math.round(x / count) * count;
        slide.style.transform = `translate3d(${distance * 103}%, ${Math.min(Math.abs(distance), 1) * 5}%, 0)`;
        if (slide.inert !== (index !== active)) slide.inert = index !== active;
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  function move(direction: number) {
    const root = stage.current!;
    const range = root.offsetHeight - root.firstElementChild!.clientHeight;
    const top = root.getBoundingClientRect().top + window.scrollY
      - parseFloat(getComputedStyle(root.firstElementChild!).top);
    const step = Math.round((window.scrollY - top) / range * count);
    const target = Math.max(0, Math.min(count, step)) + direction;
    const slot = target < 0 ? count - 1 : target > count ? 1 : target;
    const destination = top + slot / count * range;
    const lenis = Lenis.get(document.documentElement);
    if (lenis) lenis.scrollTo(destination, { immediate: Math.abs(slot - step) > 1 });
    else window.scrollTo({ top: destination, behavior: "smooth" });
  }

  return (
    <div className="reel-stage" ref={stage} style={{ "--films": count } as React.CSSProperties}>
      <div className="reel-pin">
        <ul className="film-reel">
          {WEDDING_FILMS.map(film => (
            <li key={film.slug}>
              <FilmPlayer film={film} expand={() => expand(film)} />
            </li>
          ))}
        </ul>
        <div className="reel-navigation">
          <button onClick={() => move(-1)} aria-label="Previous film"><ArrowLeft size={20} /></button>
          <span className="caption">{String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          <button onClick={() => move(1)} aria-label="Next film"><ArrowRight size={20} /></button>
        </div>
      </div>
    </div>
  );
}
