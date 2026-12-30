"use client";

import { useEffect, useRef } from "react";
import { STUDIO_CONTACT } from "@/data/portfolio";
import { HeroVideo } from "./HeroVideo";

export function HomeHero() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = stage.current!;
    // The page scroll (including Lenis smoothing) is the only animation clock.
    let previous = -1;
    function sync() {
      const progress = Math.max(0, Math.min(1, window.scrollY / 100));
      if (progress === previous) return;
      previous = progress;
      const eased = progress * progress * (3 - 2 * progress);
      hero.style.setProperty("--reveal", String(eased));
    }

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  return (
    <section ref={stage} className="home-stage">
      <div className="home-hero">
        <HeroVideo />
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-copy">
          <h1>Stories in their <em>truest form.</em></h1>
          <p className="caption">
            {STUDIO_CONTACT.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
