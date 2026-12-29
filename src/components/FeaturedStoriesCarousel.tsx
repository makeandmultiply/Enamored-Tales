"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WEDDING_STORIES } from "@/data/portfolio";

export function FeaturedStoriesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WEDDING_STORIES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + WEDDING_STORIES.length) % WEDDING_STORIES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % WEDDING_STORIES.length);
  };

  return (
    <section className="paper-surface kg-section border-t border-[#1e2918]/15">
      <div className="mx-auto max-w-[1500px]">
        {/* Section Head matching kissago.in */}
        <div className="kg-section-head">
          <div className="space-y-3 max-w-2xl">
            <p className="kg-eyebrow">Selected Projects</p>
            <h2 className="kg-heading text-[#1e2918]">
              Featured <em>stories.</em>
            </h2>
            <p className="kg-body">
              From a walk along the waterfront to a ring exchange under flowers, explore our wedding films, portraits and family celebrations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/weddings" className="kg-btn text-[#1e2918]">
              <span>View all stories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Active Story Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Dual Editorial Frame (matches kg-story-media) */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-end">
            <Link
              href={`/weddings/${current.slug}`}
              className="col-span-8 relative aspect-[4/5] overflow-hidden bg-[#1e2918]/10 group"
            >
              <Image
                src={current.coverImage}
                alt={current.coverAlt} style={{ objectPosition: current.coverPosition }}
                fill
                sizes="(max-width: 1024px) 65vw, 38vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
            <Link
              href={`/weddings/${current.slug}`}
              className="col-span-4 relative aspect-[3/4] overflow-hidden bg-[#1e2918]/10 group mb-4 sm:mb-8"
            >
              <Image
                src={current.secondaryImage}
                alt={current.secondaryAlt}
                fill
                sizes="(max-width: 1024px) 30vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Right: Story Narrative + Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span data-reveal className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4c6244]">
                {current.tag} · {current.count} frames{current.film && " · Film"}
              </span>
              <span data-reveal className="font-mono text-xs tracking-[0.18em] text-[#1e2918]/55">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(WEDDING_STORIES.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="font-serif text-4xl sm:text-5xl text-[#1e2918] font-light leading-[1.06]">
              {current.couple}
            </h3>

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/65">
              {current.title}
            </p>

            <p className="kg-body text-[15px]">{current.excerpt}</p>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-6 border-t border-[#1e2918]/15">
              <Link
                href={`/weddings/${current.slug}`}
                className="kg-who-link mt-4"
              >
                <span>View the story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous featured story"
                  className="w-11 h-11 border border-[#1e2918]/25 flex items-center justify-center text-[#1e2918] hover:bg-[#1e2918] hover:text-[#f1ebd8] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next featured story"
                  className="w-11 h-11 border border-[#1e2918]/25 flex items-center justify-center text-[#1e2918] hover:bg-[#1e2918] hover:text-[#f1ebd8] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
