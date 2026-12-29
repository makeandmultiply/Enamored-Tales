import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LotusDivider } from "@/components/LotusDivider";
import { STUDIO_CONTACT, WEDDING_STORIES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Featured Stories",
  description:
    "Weddings, engagements, portraits and family celebrations by Enamored Tales.",
};

export default function WeddingsPage() {
  return (
    <>
      <section className="paper-surface kg-section">
        <div className="mx-auto max-w-[1500px] pt-16">
          <header className="mb-16 text-center">
            <p className="kg-eyebrow mb-4">The collection</p>
            <h1 className="font-serif text-5xl sm:text-7xl text-[#1e2918]">Featured <em>Stories</em></h1>
          </header>

          <div className="space-y-24 sm:space-y-32">
            {WEDDING_STORIES.map((story, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={story.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  {/* Dual Image Spread */}
                  <div
                    className={`lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-end ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Link
                      href={`/weddings/${story.slug}`}
                      className="col-span-8 relative aspect-[4/5] overflow-hidden bg-[#1e2918]/10 group"
                    >
                      <Image
                        src={story.coverImage}
                        loading={idx === 0 ? "eager" : "lazy"}
                        alt={story.coverAlt} style={{ objectPosition: story.coverPosition }}
                        fill
                        sizes="(max-width: 1024px) 65vw, 38vw"
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </Link>
                    <Link
                      href={`/weddings/${story.slug}`}
                      className="col-span-4 relative aspect-[3/4] overflow-hidden bg-[#1e2918]/10 group mb-4 sm:mb-8"
                    >
                      <Image
                        src={story.secondaryImage}
                        alt={story.secondaryAlt}
                        fill
                        sizes="(max-width: 1024px) 30vw, 20vw"
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  {/* Narrative Block */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <p className="font-mono text-xs tracking-[0.2em] text-[#4c6244]">
                      {story.indexLabel} &mdash; {story.tag} · {story.count} frames{story.film && " · Film"}
                    </p>
                    <h3 className="font-serif text-4xl sm:text-5xl text-[#1e2918] font-light leading-[1.06]">
                      <Link
                        href={`/weddings/${story.slug}`}
                        className="hover:italic transition-all"
                      >
                        {story.couple}
                      </Link>
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/65">
                      {story.title}
                    </p>
                    <p className="kg-body text-[15px]">{story.excerpt}</p>
                    <div className="pt-2">
                      <Link
                        href={`/weddings/${story.slug}`}
                        className="kg-who-link"
                      >
                        <span>View the story</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing "Your Turn" CTA (matches kissago.in/weddings) */}
      <section className="moss-surface kg-section text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
            Your Turn
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#f1ebd8] leading-tight">
            Add your names to <em>this page.</em>
          </h2>
          <LotusDivider tone="gold" className="max-w-xs mx-auto" />
          <p className="font-body text-sm sm:text-base text-[#f1ebd8]/75 max-w-lg mx-auto leading-relaxed">
            We take a limited number of weddings each season so that no two
            dates ever compete for our attention. Tell us yours.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="kg-glass-btn">
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={STUDIO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="kg-btn border-[#dfc798]/45 text-[#dfc798]"
            >
              <span>Connect with us</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
