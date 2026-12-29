import Image from "next/image";
import Link from "next/link";
import type { WEDDING_STORIES } from "@/data/portfolio";

export function ProjectGrid({ projects, mosaic = false }: {
  projects: typeof WEDDING_STORIES;
  mosaic?: boolean;
}) {
  return (
    <div className={mosaic ? "photo-mosaic" : "story-grid"}>
      {projects.map(story => (
        <Link key={story.slug} href={`/weddings/${story.slug}`} prefetch={false}>
          <figure>
            <Image src={story.coverImage} alt={story.coverAlt} fill
              style={{ objectPosition: story.coverPosition }}
              sizes="(max-width: 720px) 50vw, 33vw" className="object-cover" />
          </figure>
          <div className="tile-label">
            <span className="caption">{story.tag} · {story.count} frames{story.film && " · Film"}</span>
            <h3>{story.couple}</h3>
            {!mosaic && <span className="outline-link">View the story</span>}
          </div>
        </Link>
      ))}
    </div>
  );
}
