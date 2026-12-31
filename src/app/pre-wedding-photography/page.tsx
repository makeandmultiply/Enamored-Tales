import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { WEDDING_STORIES } from "@/data/portfolio";
import { pageMetadata, PageSchema } from "@/data/seo";

export const metadata = pageMetadata("/pre-wedding-photography");

export default function PreWeddingPage() {
  const projects = WEDDING_STORIES.filter(story => story.tag === "Pre-wedding" || story.slug === "by-the-sea");
  return (
    <section className="collection service-collection">
      <PageSchema path="/pre-wedding-photography" />
      <header>
        <h1>Pre-Wedding Photographer in Mumbai</h1>
        <p>Personal, story-led pre-wedding sessions shaped around your connection, setting and style.</p>
      </header>
      <h2 className="caption">Selected couple stories</h2>
      <ProjectGrid service projects={projects} />
      <div className="service-note">
        <h2>Choosing a setting</h2>
        <p>Start with a place where you feel at ease. Pranali and Vivek’s session moves from the quiet steps by the water to a beach after dusk. For a different take on a couple portrait, see By the Sea.</p>
        <Link className="text-link" href="/contact">Check Your Date</Link>
        <Link className="text-link" href="/films">Watch the films</Link>
      </div>
    </section>
  );
}
