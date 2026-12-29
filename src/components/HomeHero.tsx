"use client";

import { useEffect, useRef } from "react";
import { STUDIO_CONTACT } from "@/data/portfolio";
import { HeroVideo } from "./HeroVideo";

export function HomeHero() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = stage.current!;
    let lastWheel = -Infinity;
    let touchStart: number | null = null;
    let revealing = false;

    function showCopy(visible: boolean) {
      hero.toggleAttribute("data-revealed", visible);
    }

    // Scrollbar drags, restored positions and Back to top bypass wheel events.
    function syncPosition() {
      showCopy(window.scrollY > 0);
    }

    function atStart() {
      return window.scrollY <= 0 && document.body.style.overflow !== "hidden"
        && !document.querySelector("dialog[open]");
    }

    function changeScene(down: boolean) {
      if (!atStart() || down === hero.hasAttribute("data-revealed")) return false;
      showCopy(down);
      return true;
    }

    function wheel(event: WheelEvent) {
      if (!event.cancelable || event.ctrlKey || event.metaKey || !atStart()
        || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      // Treat trackpad momentum as part of the same gesture.
      if (event.timeStamp - lastWheel >= 150 && !changeScene(event.deltaY > 0)) return;
      lastWheel = event.timeStamp;
      event.preventDefault();
      event.stopPropagation();
    }

    function start(event: TouchEvent) {
      touchStart = event.touches.length === 1 ? event.touches[0].clientY : null;
      revealing = false;
    }

    function move(event: TouchEvent) {
      if (touchStart === null || event.touches.length !== 1 || !event.cancelable) return;
      const travel = touchStart - event.touches[0].clientY;
      if (!revealing && travel !== 0) {
        revealing = changeScene(travel > 0);
        touchStart = revealing ? touchStart : null;
      }
      if (revealing) event.preventDefault();
    }

    function key(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        (event.target instanceof Element && event.target.closest("button, a, input, textarea, select, [contenteditable]"))) return;
      const down = ["ArrowDown", "PageDown"].includes(event.key) || (event.key === " " && !event.shiftKey);
      const up = ["ArrowUp", "PageUp", "Home"].includes(event.key) || (event.key === " " && event.shiftKey);
      if ((down || up) && changeScene(down)) event.preventDefault();
    }

    syncPosition();
    window.addEventListener("scroll", syncPosition, { passive: true });
    window.addEventListener("wheel", wheel, { capture: true, passive: false });
    hero.addEventListener("touchstart", start, { passive: true });
    hero.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", syncPosition);
      window.removeEventListener("wheel", wheel, true);
      hero.removeEventListener("touchstart", start);
      hero.removeEventListener("touchmove", move);
      window.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <section ref={stage} className="home-stage">
      <div className="home-hero">
        <HeroVideo />
        <div className="hero-wash" />
        <div className="hero-copy">
          <p className="font-mono text-[10px] uppercase tracking-[0.23em] sm:text-xs">
            Enamored Tales &mdash; Films &amp; Photography
          </p>
          <h1 className="my-5 font-serif text-5xl font-light leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Stories in Their{" "}
            <em className="block text-[#f6e4bc] sm:inline">Truest Form.</em>
          </h1>
          <p className="font-mono text-[10px] tracking-[0.18em] sm:text-xs">
            {STUDIO_CONTACT.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
