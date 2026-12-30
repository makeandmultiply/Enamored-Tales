"use client";

import Link from "next/link";
import { useHeaderContrast } from "./useHeaderContrast";
import { BrandLogo } from "./BrandLogo";

export function HeaderLogo({ path }: { path: string }) {
  const link = useHeaderContrast<HTMLAnchorElement>(path, "logo");

  return (
    <Link ref={link} href="/" className="opening-mark" aria-label="Enamored Tales home"
      data-tone={["/contact", "/privacy", "/terms"].includes(path) ? "green" : "paper"}>
      <BrandLogo tone="inherit" className="h-12 sm:h-16" />
    </Link>
  );
}
