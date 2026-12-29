"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, X } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { STUDIO_CONTACT } from "@/data/portfolio";

const OVERLAY_LINKS = [
  {
    href: "/",
    label: "Home",
    num: "01",
    preview: "/projects/0-0.webp",
  },
  {
    href: "/weddings",
    label: "Featured Stories",
    num: "02",
    preview: "/projects/4-0.webp",
  },
  {
    href: "/films",
    label: "Films",
    num: "03",
    preview: "/projects/6-3.webp",
  },
  {
    href: "/portfolio",
    label: "Gallery",
    num: "04",
    preview: "/projects/5-3.webp",
  },
  {
    href: "/about",
    label: "About",
    num: "05",
    preview: "/projects/8-1.webp",
  },
  {
    href: "/careers",
    label: "Careers",
    num: "06",
    preview: "/projects/14-0.webp",
  },
  {
    href: "/contact",
    label: "Contact",
    num: "07",
    preview: "/images/brand-card.jpg",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(
    OVERLAY_LINKS[0].preview
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {["/films", "/about"].includes(pathname) && (
        <header className="studio-bar">
          <Link href="/"><BrandLogo className="h-12 sm:h-16" /></Link>
          <nav aria-label="Main navigation">
            {OVERLAY_LINKS.slice(1, 5).map(link => (
              <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                {link.href === "/weddings" ? "Stories" : link.label}
              </Link>
            ))}
          </nav>
          <a href="#enquire" className="outline-link">Enquire ↗</a>
        </header>
      )}
      {(pathname === "/portfolio" || pathname.startsWith("/weddings")) && (
        <Link className="opening-mark page-mark" href="/"><BrandLogo className="h-12 sm:h-16" /></Link>
      )}
      {pathname === "/" && (
        <header className="opening-mark" aria-hidden="true">
          <BrandLogo className="h-10 sm:h-12" />
        </header>
      )}
      <button
        type="button"
        aria-label="Open full navigation menu"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => setMenuOpen(true)}
        className="menu-trigger fixed right-5 top-5 z-40 grid size-12 cursor-pointer place-content-center gap-2 sm:right-10 sm:top-8"
      >
        <span className="h-[2px] w-8 bg-white" />
        <span className="h-[2px] w-8 bg-white" />
      </button>

      {/* Fullscreen Editorial Menu Overlay (mirrors kissago.in menu-overlay) */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-0 z-[70] overflow-y-auto moss-surface flex flex-col justify-between p-6 sm:p-12 transition-all duration-500 ${
          menuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* Overlay Header */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <BrandLogo className="h-10 sm:h-14" />
            <BrandLogo variant="wordmark" tone="gold" className="h-6 sm:h-9" />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] px-5 py-2.5 border border-[#dfc798]/50 text-[#dfc798] hover:bg-[#dfc798] hover:text-[#141c10] transition-colors"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 border border-[#dfc798]/35 text-[#f1ebd8] flex items-center justify-center hover:bg-[#dfc798] hover:text-[#141c10] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Overlay Body: Links on Left, Hover Preview Frame on Right */}
        <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-8">
          <nav
            aria-label="Full site navigation"
            className="lg:col-span-7 flex flex-col gap-2 sm:gap-3"
          >
            {OVERLAY_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredPreview(link.preview)}
                  onFocus={() => setHoveredPreview(link.preview)}
                  onClick={() => setMenuOpen(false)}
                  className={`group flex items-baseline gap-5 py-1 transition-all ${
                    active
                      ? "text-[#dfc798]"
                      : "text-[#f1ebd8]/85 hover:text-[#dfc798]"
                  }`}
                >
                  <span className="font-mono text-xs tracking-[0.16em] text-[#dfc798]/60 group-hover:text-[#dfc798]">
                    {link.num}
                  </span>
                  <span className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-light leading-tight tracking-tight group-hover:italic group-hover:translate-x-2 transition-transform duration-300">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-sm ml-auto overflow-hidden border border-[#dfc798]/25 bg-[#141c10]">
              <Image
                src={hoveredPreview}
                alt="Enamored Tales preview"
                fill
                sizes="380px"
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141c10]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[#dfc798]">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                  {STUDIO_CONTACT.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Overlay Footer */}
        <div className="border-t border-[#dfc798]/20 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#f1ebd8]/75">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`tel:${STUDIO_CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 hover:text-[#dfc798] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#dfc798]" />
              <span>{STUDIO_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="inline-flex items-center gap-2 hover:text-[#dfc798] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#dfc798]" />
              <span>{STUDIO_CONTACT.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#dfc798] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#dfc798]" />
              <span>{STUDIO_CONTACT.instagramHandle}</span>
            </a>
            <a
              href={STUDIO_CONTACT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#dfc798] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#dfc798]" />
              <span>Studio Location</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
