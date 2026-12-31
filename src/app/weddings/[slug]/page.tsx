import { pageMetadata, PageSchema } from "@/data/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FilmPlayer } from "@/components/FilmPlayer";
import { ProjectAlbum } from "@/components/ProjectAlbum";
import { getAlbum, WEDDING_STORIES, WEDDING_FILMS } from "@/data/portfolio";

interface WeddingDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WEDDING_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: WeddingDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const story = WEDDING_STORIES.find((item) => item.slug === slug);
  if (!story) return { title: "Story Not Found" };
  return pageMetadata("/weddings/" + slug);
}

export default async function WeddingDetailPage({
  params,
}: WeddingDetailProps) {
  const { slug } = await params;
  const index = WEDDING_STORIES.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const story = WEDDING_STORIES[index];
  const nextStory = WEDDING_STORIES[(index + 1) % WEDDING_STORIES.length];
  const film = WEDDING_FILMS.find((item) => item.slug === slug);
  const storyPhotos = getAlbum(story.slug);

  return (
    <>
      <PageSchema path={"/weddings/" + slug} />
      <section className="inner-hero story-hero">
        <Image src={story.coverImage} alt={story.coverAlt} fill preload sizes="100vw"
          className="object-cover" style={{ objectPosition: story.heroPosition }} />
        <div className="relative">
          <div>
            <span className="caption">— &nbsp; {story.tag}{film && " · Film"}</span>
            <h1>{story.couple.split(" & ").map((part, i) =>
              <span key={part}>{i > 0 && <em> &amp; </em>}{part}</span>)}</h1>
          </div>
          <p>Enamored Tales<br />Photography &amp; Film</p>
        </div>
        <a href="#story" className="scroll-note">Scroll</a>
      </section>
      <section id="story" className="project-summary">
        <div>
          <Link href="/portfolio" className="caption">← All projects</Link>
          <h2>{story.couple}</h2>
        </div>
        <div>
          <p>{story.excerpt}</p>
          <a href="#photographs" className="outline-link">View full gallery ↓</a>
        </div>
      </section>
      {film && <div id="project-film" className="mx-[4vw] mb-12"><FilmPlayer film={film} /></div>}
      <section id="photographs" aria-label="Photographs">
        <ProjectAlbum name={story.couple} photos={storyPhotos} />
      </section>
      <section className="next-story">
        <Image src={nextStory.coverImage} alt="" fill className="object-cover" sizes="100vw"
          style={{objectPosition: nextStory.heroPosition}} />
        <div className="relative">
          <p className="caption">Next story</p>
          <h2>{nextStory.couple}</h2>
          <Link href={`/weddings/${nextStory.slug}`} className="outline-link">View the story</Link>
          <a href="#enquire" className="outline-link">Enquire</a>
        </div>
      </section>
    </>
  );
}
