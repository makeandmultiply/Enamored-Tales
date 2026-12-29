import type { Metadata } from "next";
import { HeroVideo } from "@/components/HeroVideo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FilmsShowcase } from "@/components/FilmsShowcase";
import { LotusDivider } from "@/components/LotusDivider";
import { STUDIO_CONTACT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Films",
  description:
    "Wedding teasers, documentary films, and engagement reels crafted by Enamored Tales Photo & Films.",
};

export default function FilmsPage() {
  return (
    <>
      {/* Inner Hero */}
      <section className="inner-hero">
        <HeroVideo />
        <div className="inner-hero-overlay" />

        <div className="relative z-10 mx-auto max-w-[1500px] w-full px-6 sm:px-12 pb-16 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#dfc798]">
              Moving Pictures
            </p>
            <h1 className="inner-hero-title">Films</h1>
          </div>
          <p className="font-body text-sm sm:text-base text-[#f1ebd8]/80 max-w-md leading-relaxed">
            Every celebration has a story that deserves to be relived. These
            films bring together the sounds, emotions and raw moments that make
            every wedding special in its own way.
          </p>
        </div>
      </section>

      {/* Dark Moss Films Archive */}
      <section className="moss-surface kg-section kg-section-dark">
        <div className="mx-auto max-w-[1500px]">
          <div className="kg-section-head">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
                The Films
              </p>
              <h2 className="kg-heading text-[#f1ebd8]">
                Wedding films, <em>just as they happened.</em>
              </h2>
            </div>
          </div>

          <FilmsShowcase />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="paper-surface kg-section text-center border-t border-[#1e2918]/15">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="kg-eyebrow">New Releases</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1e2918] font-light">
            Every film, as it&apos;s released.
          </h2>
          <LotusDivider tone="green" className="max-w-xs mx-auto" />
          <p className="kg-body mx-auto">
            Follow our latest reels and full teasers on Instagram, or tell us
            about your upcoming wedding and the next film could be yours.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="kg-btn text-[#1e2918]"
            >
              <span>Follow {STUDIO_CONTACT.instagramHandle}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="kg-btn bg-[#1e2918] text-[#f1ebd8] border-[#1e2918]"
            >
              <span>Check your date</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
