import { useEffect, useRef } from "react";

type Media = HTMLImageElement | HTMLVideoElement;

function luminance(r: number, g: number, b: number) {
  return .2126 * r + .7152 * g + .0722 * b;
}

// Map the control's viewport footprint back to the source image or video.
function sample(ctx: CanvasRenderingContext2D, media: Media, area: DOMRect) {
  const video = media instanceof HTMLVideoElement;
  if (video && media.readyState < 2) return;
  const width = video ? media.videoWidth : media.naturalWidth;
  const height = video ? media.videoHeight : media.naturalHeight;
  const box = media.getBoundingClientRect();
  if (!width || !height || !box.width || !box.height) return;

  const style = getComputedStyle(media);
  const fit = style.objectFit === "contain" ? Math.min : Math.max;
  const scale = fit(box.width / width, box.height / height);
  const [x, y] = style.objectPosition.split(" ").map(value => parseFloat(value) / 100);
  const left = area.left - box.left - (box.width - width * scale) * x;
  const top = area.top - box.top - (box.height - height * scale) * y;

  ctx.clearRect(0, 0, 12, 8);
  ctx.drawImage(media, left / scale, top / scale, area.width / scale,
    area.height / scale, 0, 0, 12, 8);
  const pixels = ctx.getImageData(0, 0, 12, 8).data;
  let sum = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    sum += luminance(pixels[i], pixels[i + 1], pixels[i + 2]);
  }
  const level = sum / 96;
  if (media.closest(".next-story")) return level * .45;
  if (media.closest(".story-hero, .feature-stage")) {
    const position = (area.top - box.top) / box.height;
    return level * (position < .33 ? .7 + position : 1 - (position - .33) * 1.15);
  }
  return level;
}

export function useHeaderContrast<T extends HTMLElement>(path: string, kind: "logo" | "menu") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const control = ref.current!;
    const canvas = document.createElement("canvas");
    canvas.width = 12;
    canvas.height = 8;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let timer: number | undefined;
    let videoBehind = false;

    function refresh() {
      timer = undefined;
      if (document.hidden || document.querySelector("dialog[open], #site-menu.visible")) return;
      videoBehind = false;
      const box = control.getBoundingClientRect();
      // Use the resting position even while the logo is sliding back into view.
      const area = kind === "logo" && getComputedStyle(control).position === "fixed"
        ? new DOMRect(control.offsetLeft, control.offsetTop, box.width, box.height)
        : box;
      const layers = document.elementsFromPoint(area.left + area.width / 2, area.top + area.height / 2);
      let level: number | undefined;
      for (const layer of layers) {
        if (control.contains(layer) || layer.closest(".studio-loader, .lotus-drift")) continue;
        if (layer instanceof HTMLVideoElement || layer instanceof HTMLImageElement) {
          videoBehind = layer instanceof HTMLVideoElement;
          if (ctx) level = sample(ctx, layer, area);
          if (level !== undefined) break;
        }
        const color = getComputedStyle(layer).backgroundColor.match(/[\d.]+/g)?.map(Number);
        if (color && (color[3] ?? 1) > .8) {
          level = luminance(color[0], color[1], color[2]);
          break;
        }
      }
      // Avoid flicker when successive frames are close to the threshold.
      if (level !== undefined && (level > 145 || level < 123 || !control.dataset.tone)) {
        control.dataset.tone = level > 134 ? "green" : "paper";
      }
    }

    function schedule() {
      if (kind === "logo") {
        control.toggleAttribute("data-scrolled", window.scrollY > 0);
        if (window.scrollY > 0) return;
      }
      if (timer === undefined) timer = window.setTimeout(refresh, 50);
    }

    schedule();
    const interval = window.setInterval(() => {
      if (videoBehind) schedule();
    }, 250);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("load", schedule, true);
    document.addEventListener("loadeddata", schedule, true);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("load", schedule, true);
      document.removeEventListener("loadeddata", schedule, true);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [kind, path]);

  return ref;
}
