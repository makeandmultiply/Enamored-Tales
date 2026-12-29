"use client";

import Lenis from "lenis";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { LotusDivider } from "@/components/LotusDivider";
import { STUDIO_CONTACT } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    const lenis = Lenis.get(document.documentElement);
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo(0, 0);
  };

  return (
    <footer className="moss-surface border-t border-[#dfc798]/20 text-[#f1ebd8]">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#dfc798]/20">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <BrandLogo variant="monogram" tone="gold" className="h-12" />
              <BrandLogo variant="wordmark" tone="gold" className="h-9" />
            </div>
            <p className="font-serif text-2xl sm:text-3xl italic text-[#f1ebd8]/90">
              Let&apos;s tell your story.
            </p>
            <p className="text-sm text-[#f1ebd8]/70 leading-relaxed max-w-sm">
              {STUDIO_CONTACT.tagline}. Bespoke wedding photography and films
              crafted with quiet grace and emotional depth across India and
              worldwide.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="kg-btn border-[#dfc798]/55 text-[#dfc798]"
              >
                <span>Check your date</span>
              </Link>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#dfc798]/70">
              Navigate
            </p>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/weddings", label: "Featured Stories" },
                { href: "/films", label: "Films" },
                { href: "/portfolio", label: "Gallery" },
                { href: "/about", label: "About" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#f1ebd8]/80 hover:text-[#dfc798] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column (from business card) */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#dfc798]/70">
              Connect With Us
            </p>
            <div className="space-y-3 text-sm text-[#f1ebd8]/85">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="flex items-center gap-3 hover:text-[#dfc798] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#dfc798] shrink-0" />
                <span>{STUDIO_CONTACT.email}</span>
              </a>
              <a
                href={`tel:${STUDIO_CONTACT.phoneRaw}`}
                className="flex items-center gap-3 hover:text-[#dfc798] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#dfc798] shrink-0" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={STUDIO_CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[#dfc798] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#dfc798] shrink-0" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[#dfc798] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#dfc798] shrink-0" />
                <span>{STUDIO_CONTACT.instagramHandle}</span>
              </a>
              <a
                href={STUDIO_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[#dfc798] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#dfc798] shrink-0" />
                <span>Open Studio on Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <LotusDivider tone="gold" className="py-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f1ebd8]/65">
          <p>&copy; {new Date().getFullYear()} Enamored Tales Photo &amp; Films.</p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#dfc798] transition-colors"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#dfc798] transition-colors"
            >
              Terms &amp; conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.14em] text-[#dfc798] hover:text-[#f1ebd8] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
