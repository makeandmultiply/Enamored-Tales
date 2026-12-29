"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

// Stagger the two margins so petals never fall in matching pairs.
const petals = [
  { x: 6, y: 0.14, size: 34, speed: 0.42 },
  { x: 92, y: 0.35, size: 25, speed: 0.31 },
  { x: 9, y: 0.65, size: 21, speed: 0.27 },
  { x: 96, y: 0.86, size: 36, speed: 0.49 },
  { x: 16, y: 0.43, size: 29, speed: 0.54 },
  { x: 84, y: 0.07, size: 18, speed: 0.36 },
  { x: 4, y: 0.93, size: 23, speed: 0.38 },
  { x: 88, y: 0.61, size: 31, speed: 0.46 },
];

// Older browsers can reveal a group on entry even without view timelines.
function observeEntrances() {
  if (CSS.supports("(animation-timeline: view()) and (animation-range: cover 0% cover 20vh)")) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("story-in-view", entry.isIntersecting);
    }
  });
  function watch(root: Element) {
    const selector = ":is(main, footer) :is(h1, h2, h3, p, li, figure, a, button, label, .lotus-divider, [data-reveal], [role=img], div.overflow-hidden > img, video):not(.home-hero *, dialog *, [role=dialog] *, figure *, li *, button *, a *, p *, h2 *, h3 *, video + button)";
    if (root.matches(selector)) observer.observe(root);
    root.querySelectorAll(selector).forEach((item) => observer.observe(item));
  }

  watch(document.body);
  const updates = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof Element) watch(node);
      }
    }
  });
  updates.observe(document.body, { childList: true, subtree: true });
  return () => {
    observer.disconnect();
    updates.disconnect();
    document.querySelectorAll(".story-in-view").forEach((item) => item.classList.remove("story-in-view"));
  };
}

function enableScroll(layer: HTMLDivElement) {
  const disconnectEntrances = observeEntrances();
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.095,
    anchors: true,
    stopInertiaOnNavigate: true,
    allowNestedScroll: true,
  });

  const elements = layer.querySelectorAll<SVGSVGElement>(".lotus-petal");
  let fadeTimer: number;

  function syncOverlay() {
    if (document.body.style.overflow === "hidden" || document.querySelector("dialog[open]")) {
      lenis.stop();
      layer.removeAttribute("data-moving");
    } else {
      lenis.start();
    }
  }

  // The menu and photo viewers lock the body. Films use a native dialog.
  const observer = new MutationObserver(syncOverlay);
  observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
  document.addEventListener("toggle", syncOverlay, true);
  syncOverlay();

  lenis.on("scroll", ({ scroll, isStopped }) => {
    if (isStopped) return;
    const height = window.innerHeight + 100;
    const margin = Math.min(window.innerWidth * 0.04, 58);
    elements.forEach((element, i) => {
      const { x, y, speed } = petals[i];
      const distance = scroll * speed;
      const phase = distance / 115 + i * 2.4;
      const top = (height * y + distance) % height - 50;
      const side = x < 50 ? 1 : -1;
      const inset = Math.min(x, 100 - x) / 16;
      const left = side * margin * (0.22 + inset * 0.51 + 0.24 * Math.sin(phase));
      const angle = side * (phase * 48 + 22 * Math.sin(phase));
      element.style.transform = `translate3d(calc(-50% + ${left}px), ${top}px, 0) rotate(${angle}deg) rotateY(${phase * 68}deg)`;
    });
    layer.dataset.moving = "";
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(() => layer.removeAttribute("data-moving"), 180);
  });

  return () => {
    window.clearTimeout(fadeTimer);
    observer.disconnect();
    document.removeEventListener("toggle", syncOverlay, true);
    layer.removeAttribute("data-moving");
    disconnectEntrances?.();
    lenis.destroy();
  };
}

export function LotusScroll() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    function syncMotion() {
      dispose?.();
      dispose = motion.matches ? undefined : enableScroll(layer.current!);
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      dispose?.();
    };
  }, []);

  return (
    <div ref={layer} className="lotus-drift" aria-hidden="true">
      <svg width="0" height="0">
        <defs>
          <linearGradient id="lotus-blush" x1="0" y1="0" x2=".65" y2="1">
            <stop stopColor="#a9425c" />
            <stop offset=".38" stopColor="#e78f9e" />
            <stop offset=".8" stopColor="#ffded6" />
            <stop offset="1" stopColor="#e6bb78" />
          </linearGradient>
          <g id="lotus-petal">
            <path d="M18 1C16 10 1 13 2 27C3 38 12 44 17 45C31 39 35 23 25 11Z" fill="url(#lotus-blush)" />
            <path d="M18 1C24 20 7 24 17 45C32 36 34 19 18 1Z" fill="#aa354d" opacity=".22" />
            <path d="M18 4C20 18 8 28 17 44M9 18Q3 32 16 43M24 15Q28 29 18 42" fill="none" stroke="#fff3da" strokeWidth=".8" opacity=".65" />
          </g>
        </defs>
      </svg>
      {petals.map(({ size, x }) => (
        <svg key={x} className="lotus-petal" viewBox="0 0 34 46"
          style={{ left: x < 50 ? "0%" : "100%", width: size }}>
          <use href="#lotus-petal" />
        </svg>
      ))}
    </div>
  );
}
