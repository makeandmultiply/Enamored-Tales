"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WEDDING_STORIES } from "@/data/portfolio";

const featured = ["akshata-mandar-wedding", "saurabh-pradnya", "ujwala-madhur", "by-the-sea"].map(
  slug => WEDDING_STORIES.find(story => story.slug === slug)!
);

export function FeaturedStoriesCarousel() {
  const [index, setIndex] = useState(0);
  const story = featured[index];
  return (
    <section className="paper-surface">
      <div className="chapter">
        <div>
          <h2>Featured <em>stories.</em></h2>
          <p>From a quiet walk under the trees to the moment the garlands go on, spend a little time with each couple.</p>
        </div>
        <Link href="/weddings" className="outline-link">View all stories</Link>
      </div>
      <div className="feature-stage" aria-live="polite">
        <Image key={story.slug} src={story.coverImage} alt={story.coverAlt} fill sizes="100vw"
          className="object-cover" style={{objectPosition: story.heroPosition}} />
        <div className="relative">
          <span className="caption">{story.tag}</span>
          <h3>{story.couple}</h3>
          <p>{story.excerpt}</p>
          <Link href={`/weddings/${story.slug}`} className="outline-link">View the story</Link>
        </div>
        <div className="feature-controls">
          <button aria-label="Previous featured story" onClick={() => setIndex((index + featured.length - 1) % featured.length)}><ArrowLeft /></button>
          <button aria-label="Next featured story" onClick={() => setIndex((index + 1) % featured.length)}><ArrowRight /></button>
          <span>0{index + 1} / 0{featured.length}</span>
        </div>
      </div>
    </section>
  );
}
