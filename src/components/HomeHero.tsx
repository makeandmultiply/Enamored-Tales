"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { STUDIO_CONTACT } from "@/data/portfolio";
import { HeroVideo } from "./HeroVideo";

export function HomeHero() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = stage.current!;
    const distance = parseFloat(getComputedStyle(hero).getPropertyValue("--intro-distance"));
    const revealMs = 780;
    let wheelStart = -Infinity;
    let lastWheel = -Infinity;
    let touchStart: Touch | undefined;
    let consumingSwipe = false;
    let heldKey = "";

    function atOpening() {
      return window.scrollY <= 0 && document.body.style.overflow !== "hidden"
        && !document.querySelector("dialog[open]");
    }

    function reveal() {
      const lenis = Lenis.get(document.documentElement);
      if (lenis) {
        // Keep the destination fixed so a second wheel gesture builds on it.
        lenis.scrollTo(distance, { duration: revealMs / 1000, easing: t => t, programmatic: false });
      } else {
        window.scrollTo({ top: distance, behavior: "instant" });
      }
    }

    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || !event.deltaY) return;
      if (event.deltaY < 0) {
        wheelStart = -Infinity;
        lastWheel = -Infinity;
        return;
      }
      // A trackpad keeps sending deltas after the fingers lift.
      const continuing = event.timeStamp - wheelStart < revealMs ||
        event.timeStamp - lastWheel < 250;
      if (!continuing && (!atOpening() || Math.abs(event.deltaX) >= event.deltaY)) return;
      lastWheel = event.timeStamp;
      event.preventDefault();
      event.stopPropagation();
      if (!continuing) {
        wheelStart = event.timeStamp;
        reveal();
      }
    }

    function start(event: TouchEvent) {
      consumingSwipe = false;
      touchStart = atOpening() && event.touches.length === 1 ? event.touches[0] : undefined;
    }

    function move(event: TouchEvent) {
      if (event.touches.length !== 1 || !event.cancelable) return;
      if (touchStart) {
        const dy = touchStart.clientY - event.touches[0].clientY;
        const dx = touchStart.clientX - event.touches[0].clientX;
        touchStart = undefined;
        consumingSwipe = dy > Math.abs(dx);
        if (consumingSwipe) reveal();
      }
      if (consumingSwipe) {
        // Lenis cancels an in-progress animation on native touch movement.
        event.preventDefault();
        event.stopPropagation();
      }
    }

    function key(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
        !["ArrowDown", "PageDown", " "].includes(event.key) ||
        (event.target instanceof Element && event.target.closest("button,a,input,textarea,select,[contenteditable]"))) return;
      if (event.repeat && event.key === heldKey) {
        event.preventDefault();
      } else if (atOpening()) {
        event.preventDefault();
        heldKey = event.key;
        reveal();
      }
    }

    function release() {
      heldKey = "";
    }

    // Both layers follow actual scroll position, including reverse scrolling.
    let previous = -1;
    function sync() {
      const progress = Math.max(0, Math.min(1, window.scrollY / distance));
      if (progress === previous) return;
      previous = progress;
      const eased = progress * progress * (3 - 2 * progress);
      hero.style.setProperty("--reveal", String(eased));
    }

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("wheel", wheel, { capture: true, passive: false });
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchmove", move, { capture: true, passive: false });
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", release);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("wheel", wheel, true);
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchmove", move, true);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", release);
    };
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
