"use client";

import Image from "next/image";
import { useState } from "react";
import { GALLERY_CATEGORIES, WEDDING_STORIES, type GalleryCategory } from "@/data/portfolio";
import { ProjectGrid } from "./ProjectGrid";

const entries = [
  ["Weddings", "ujwala-madhur"],
  ["Pre-wedding", "pranali-vivek-pre-wedding"],
  ["Engagements", "akshata-mandar-engagement"],
] as const;

export function PortfolioGallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const projects = WEDDING_STORIES.filter(story => category === "All" || story.tag === category);

  return (
    <>
      <div className="gallery-doors">
        {entries.map(([tag, slug], index) => {
          const story = WEDDING_STORIES.find(item => item.slug === slug)!;
          return (
            <a href="#albums" key={tag} onClick={() => setCategory(tag)}>
              <Image src={index === 1 ? "/projects/0_117.webp" : story.coverImage} alt={index === 1 ? story.secondaryAlt : story.coverAlt} fill
                preload={index === 0} sizes={index === 0 ? "(max-width:720px) 100vw, 33vw" : "(max-width:720px) 50vw, 33vw"}
                className="object-cover" style={{objectPosition: index === 1 ? "center" : "50% 23%"}} />
              <span>{tag}</span>
            </a>
          );
        })}
      </div>
      <section className="archive" id="albums">
        <div className="archive-filters" aria-label="Filter albums" role="group">
          {GALLERY_CATEGORIES.map(tag => (
            <button key={tag} type="button" aria-pressed={category === tag} onClick={() => setCategory(tag)}>
              {tag === "All" ? "All projects" : tag} ↓
            </button>
          ))}
        </div>
        <header aria-live="polite">
          <p className="caption">Enamored Tales &nbsp; / &nbsp; {projects.length} {projects.length === 1 ? "project" : "projects"}</p>
          <h1>{category === "All" ? "Photography gallery" : category}</h1>
        </header>
        <ProjectGrid projects={projects} mosaic />
      </section>
    </>
  );
}
