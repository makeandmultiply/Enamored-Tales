"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BrandLogo } from "./BrandLogo";

type Cover = HTMLImageElement | HTMLVideoElement;

// Sample only the area behind the mark, including the crop from object-fit: cover.
function brightness(ctx: CanvasRenderingContext2D, cover: Cover, mark: HTMLElement) {
  const width = cover instanceof HTMLVideoElement ? cover.videoWidth : cover.naturalWidth;
  const height = cover instanceof HTMLVideoElement ? cover.videoHeight : cover.naturalHeight;
  const box = cover.getBoundingClientRect();
  if (!width || !height || !box.width || !box.height) return;

  const scale = Math.max(box.width / width, box.height / height);
  const [x, y] = getComputedStyle(cover).objectPosition.split(" ").map(value => parseFloat(value) / 100);
  const left = mark.offsetLeft - box.left - (box.width - width * scale) * x;
  const top = mark.offsetTop - box.top - (box.height - height * scale) * y;
  ctx.drawImage(cover, left / scale, top / scale, mark.offsetWidth / scale,
    mark.offsetHeight / scale, 0, 0, 12, 8);
  const pixels = ctx.getImageData(0, 0, 12, 8).data;
  let sum = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    sum += pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722;
  }
  // Story covers have a dark gradient across their upper edge.
  return sum / 96 * (cover.closest(".story-hero") ? 0.78 : 1);
}

export function HeaderLogo({ path }: { path: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const paperPage = ["/contact", "/careers", "/privacy", "/terms"].includes(path);

  useEffect(() => {
    const mark = link.current!;
    const canvas = document.createElement("canvas");
    canvas.width = 12;
    canvas.height = 8;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let cover: Cover | null = null;

    function refresh() {
      const hidden = window.scrollY > 0;
      mark.toggleAttribute("data-scrolled", hidden);
      if (hidden || document.hidden || !ctx) return;
      if (!cover?.isConnected) {
        cover = document.querySelector<Cover>("main .home-hero video, main .story-hero > img, main .gallery-doors a:first-child img");
      }
      if (!cover || cover.closest("[data-revealed]")) return;
      if (cover instanceof HTMLVideoElement && cover.readyState < 2) return;
      const level = brightness(ctx, cover, mark);
      // A small dead band keeps the logo steady during subtle lighting changes.
      if (level !== undefined && (level > 145 || level < 123)) {
        mark.dataset.tone = level > 145 ? "green" : "paper";
      }
    }

    refresh();
    const timer = path === "/" ? window.setInterval(refresh, 300) : undefined;
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);
    document.addEventListener("load", refresh, true);
    document.addEventListener("loadeddata", refresh, true);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("load", refresh, true);
      document.removeEventListener("loadeddata", refresh, true);
    };
  }, [path]);

  return (
    <Link ref={link} href="/" className="opening-mark" aria-label="Enamored Tales home"
      data-tone={paperPage ? "green" : "paper"}>
      <BrandLogo tone="inherit" className="h-12 sm:h-16" />
    </Link>
  );
}
