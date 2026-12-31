import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { WEDDING_STORIES } from "@/data/portfolio";
import { pageMetadata, PageSchema } from "@/data/seo";

export const metadata = pageMetadata("/engagement-photography");

export default function EngagementPage() {
  const projects = WEDDING_STORIES.filter(story => story.tag === "Engagements");
  return (
    <section className="collection service-collection">
      <PageSchema path="/engagement-photography" />
      <header>
        <h1>Engagement Photographer in Mumbai</h1>
        <p>From the ring exchange to the people sharing it with you, we capture engagement celebrations with care and a story-first approach.</p>
      </header>
      <h2 className="caption">Engagement stories</h2>
      <ProjectGrid service projects={projects} />
      <div className="service-note">
        <h2>Planning the day</h2>
        <p>Tell us which family rituals to look out for and who you want in the portraits. Leave a little time for the two of you, too. Saurabh and Pradnya stepped outside for a quiet portrait before the evening lights.</p>
        <Link className="text-link" href="/contact">Check Your Date</Link>
        <Link className="text-link" href="/films">Watch the films</Link>
      </div>
    </section>
  );
}
