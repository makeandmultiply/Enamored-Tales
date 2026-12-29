import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WEDDING_STORIES } from "@/data/portfolio";

export function ProjectGrid({ projects }: { projects: typeof WEDDING_STORIES }) {
  return (
    <div className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((story, index) => (
        <Link key={story.slug} href={`/weddings/${story.slug}`} prefetch={false}
          className="group block text-[#1e2918]">
          <span className="relative block aspect-[4/5] overflow-hidden bg-[#1e2918]/10">
            <Image src={story.coverImage} alt={story.coverAlt} style={{ objectPosition: story.coverPosition }} fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
              className="object-cover transition-transform duration-1000 motion-safe:group-hover:scale-105" />
          </span>
          <span className="mt-5 flex items-center justify-between gap-3 font-serif text-3xl xl:text-4xl">
            {story.couple}
            <ArrowUpRight className="size-5 shrink-0 text-[#946d40] transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-3 flex flex-wrap justify-between gap-2 border-t border-[#1e2918]/20 pt-3 font-mono text-[10px] tracking-[.14em] uppercase text-[#4c6244]">
            <span>{story.tag}</span>
            <span>{story.count} frames{story.film && " · Film"}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
