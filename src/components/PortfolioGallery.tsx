"use client";

import { useState } from "react";
import { GALLERY_CATEGORIES, WEDDING_STORIES, type GalleryCategory } from "@/data/portfolio";
import { ProjectGrid } from "./ProjectGrid";

export function PortfolioGallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const projects = WEDDING_STORIES.filter(story => category === "All" || story.tag === category);

  return (
    <>
      <div aria-label="Filter albums" role="group" className="mb-12 flex flex-wrap justify-center gap-x-6 gap-y-2 border-y border-[#1e2918]/20 py-4">
        {GALLERY_CATEGORIES.map(tag => (
          <button key={tag} type="button" aria-pressed={category === tag}
            onClick={() => setCategory(tag)}
            className="cursor-pointer border-b border-transparent py-3 font-mono text-[11px] tracking-[.14em] uppercase text-[#536449] hover:text-[#1e2918] aria-pressed:border-[#936b39] aria-pressed:text-[#1e2918]">
            {tag}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{projects.length} albums</p>
      <ProjectGrid projects={projects} />
    </>
  );
}
