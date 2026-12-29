import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LotusDivider } from "@/components/LotusDivider";
import { GALLERY_PHOTOS, WEDDING_STORIES, WEDDING_FILMS } from "@/data/portfolio";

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
  return {
    title: `${story.couple} — ${story.tag}`,
    description: story.excerpt,
  };
}

export default async function WeddingDetailPage({
  params,
}: WeddingDetailProps) {
  const { slug } = await params;
  const index = WEDDING_STORIES.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const story = WEDDING_STORIES[index];
  const nextStory = WEDDING_STORIES[(index + 1) % WEDDING_STORIES.length];
  const film = WEDDING_FILMS.find((item) => item.src === `/videos/${story.film}.mp4`);
  const storyPhotos = GALLERY_PHOTOS.filter((photo) =>
    story.galleryIds.includes(photo.id)
  );

  return (
    <>
      {/* Fullscreen Story Hero */}
      <section className="inner-hero">
        <Image
          src={story.coverImage}
          alt={story.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: story.coverPosition ?? "50% 32%" }}
        />
        <div className="inner-hero-overlay" />

        <div className="relative z-10 mx-auto max-w-[1500px] w-full px-6 sm:px-12 pb-16 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <Link
              href="/weddings"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#dfc798] hover:text-[#f1ebd8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Stories</span>
            </Link>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#dfc798]/85">
              {story.tag}
            </p>
            <h1 className="inner-hero-title">{story.couple}</h1>
          </div>

          <div className="text-left lg:text-right font-mono text-xs uppercase tracking-[0.18em] text-[#f1ebd8]/75 space-y-1.5">
            <p>Project {story.indexLabel}</p>
            <p>{storyPhotos.length} frames{film && ` · Film ${film.duration}`}</p>
          </div>
        </div>
      </section>

      {/* The Story Intro */}
      <section className="paper-surface kg-section">
        <div className="mx-auto max-w-[1300px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="kg-eyebrow">The Story</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1e2918] font-light leading-tight">
              {story.title}
            </h2>
            <LotusDivider tone="green" className="max-w-[160px] justify-start pt-2" />
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="kg-body">{story.excerpt}</p>
            {film && (
              <a href="#project-film" className="kg-who-link">Watch the film ↓</a>
            )}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1300px] columns-1 gap-5 sm:columns-2">
          {storyPhotos.map((photo) => (
            <figure key={photo.id} className="mb-5 break-inside-avoid">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 100vw, 50vw"
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>

        {film && (
          <div id="project-film" className="mx-auto mt-16 max-w-[1200px] scroll-mt-24">
            <h2 className="mb-6 font-serif text-4xl">{film.category} · {film.duration}</h2>
            <video controls playsInline preload="none" poster={film.poster} src={film.src}
              aria-label={film.title} className="mx-auto max-h-[80svh] w-full bg-black" />
          </div>
        )}
      </section>

      {/* Next Story Banner */}
      <section className="moss-surface kg-section text-center">
        <div className="mx-auto max-w-3xl space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
            Next Story
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#f1ebd8]">
            {nextStory.couple}
          </h2>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f1ebd8]/70">
            {nextStory.tag}
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link href={`/weddings/${nextStory.slug}`} className="kg-glass-btn">
              <span>View the story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="kg-btn border-[#dfc798]/45 text-[#dfc798]"
            >
              <span>Connect with us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
