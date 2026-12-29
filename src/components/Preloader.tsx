"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { LotusDivider } from "@/components/LotusDivider";

export function Preloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("et_preloaded")) {
      const hideTimer = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(hideTimer);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + 16);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        sessionStorage.setItem("et_preloaded", "1");
        window.setTimeout(() => setClosing(true), 120);
        window.setTimeout(() => setVisible(false), 680);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, []);

  if (!visible || pathname === "/") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] moss-surface flex flex-col items-center justify-center px-6 transition-all duration-700 ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="animate-preloader-in flex flex-col items-center gap-7 max-w-xs w-full text-center">
        <BrandLogo className="h-24 sm:h-28" />
        <LotusDivider tone="gold" className="w-44" />
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#dfc798]/85">
          Enamored Tales &bull; Photo &amp; Films
        </p>

        <div className="w-48 space-y-2 pt-2">
          <div className="h-px w-full bg-[#dfc798]/20 overflow-hidden">
            <div
              className="h-full bg-[#dfc798] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#dfc798]/70">
            {String(progress).padStart(3, "0")}%
          </p>
        </div>
      </div>
    </div>
  );
}
