import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LotusDivider } from "@/components/LotusDivider";
import { ABOUT_PILLARS, STUDIO_CONTACT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, creative vision, and ethos behind Enamored Tales Photo & Films.",
};

export default function AboutPage() {
  return (
    <>
      {/* Inner Hero */}
      <section className="inner-hero">
        <Image
          src="/projects/0-0.webp"
          alt="Enamored Tales editorial wedding photography"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="inner-hero-overlay" />

        <div className="relative z-10 mx-auto max-w-[1500px] w-full px-6 sm:px-12 pb-16 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#dfc798]">
              {STUDIO_CONTACT.brand} &bull; {STUDIO_CONTACT.subBrand}
            </p>
            <h1 className="inner-hero-title">About us</h1>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#dfc798]/90">
            {STUDIO_CONTACT.tagline}
          </p>
        </div>
      </section>

      {/* Story of Enamored Tales */}
      <section className="paper-surface kg-section">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo tone="green" className="h-10 sm:h-12" />
              <p className="kg-eyebrow">Story of Enamored Tales</p>
            </div>
            <h2 className="kg-heading text-[#1e2918]">
              Born from friendship, light, and{" "}
              <em>a love for honest stories.</em>
            </h2>
            <p className="kg-body">
              Enamored Tales began with a shared conviction: that wedding
              photographs and films should feel like memory itself—warm,
              unhurried, and true to the people inside them.
            </p>
            <p className="kg-body">
              We started capturing intimate celebrations for friends and word-of-mouth
              couples, learning early on that the most unforgettable moments
              never happen on cue. They unfold in the half-second between a
              parent&apos;s blessing, a shared glance across the mandap, and
              uncontrolled laughter at dusk.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-start">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#1e2918]/10">
              <Image
                src="/projects/5-3.webp"
                alt="Bride in orange silk"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#1e2918]/10 mt-10 sm:mt-16">
              <Image
                src="/projects/8-1.webp"
                alt="Neha and Kautuk smiling together"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Creative Pillars (mirrors kissago.in/about The founders) */}
      <section className="moss-surface kg-section kg-section-dark">
        <div className="mx-auto max-w-[1400px]">
          <div className="kg-section-head">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
                Our Craft
              </p>
              <h2 className="kg-heading text-[#f1ebd8]">
                Three pillars of <em>our craft.</em>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_PILLARS.map((pillar) => (
              <div key={pillar.role} className="space-y-5">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#141c10] border border-[#dfc798]/20">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#dfc798]">
                  {pillar.role}
                </p>
                <h3 className="font-serif text-3xl text-[#f1ebd8]">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-[#f1ebd8]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Brand Ethos */}
      <section className="paper-surface kg-section">
        <div className="mx-auto max-w-[1300px] space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="kg-eyebrow">Vision</p>
              <h2 className="kg-heading text-[#1e2918] mt-3">
                Beyond the <em>familiar.</em>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="kg-body">
                We hope to take Enamored Tales beyond the familiar—exploring
                stories of love across different cultures, heritage palaces,
                coastal cliffs, and intimate backyards. To experience new
                traditions and discover the many ways families celebrate.
              </p>
              <p className="kg-body">
                Our ambition is to create photographs and films that hold
                meaning far beyond the wedding week—quiet heirlooms you return
                to decades later.
              </p>
            </div>
          </div>

          <LotusDivider tone="green" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="kg-eyebrow">Brand Ethos</p>
              <h2 className="kg-heading text-[#1e2918] mt-3">
                Preserving stories <em>as they truly are.</em>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="kg-body">
                At Enamored Tales, we believe in preserving genuine emotions,
                unplanned laughter, and the subtle details that make every
                celebration uniquely its own.
              </p>
              <p className="kg-body">
                To us, photographs and films are more than archives—they carry
                voices, faces, and warmth from one generation to the next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="moss-surface kg-section text-center">
        <div className="mx-auto max-w-2xl space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
            Careers
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#f1ebd8] font-light">
            Tell stories <em>with us.</em>
          </h2>
          <p className="font-body text-sm sm:text-base text-[#f1ebd8]/75">
            We are always glad to meet photographers, filmmakers and editors
            who see weddings the way we do.
          </p>
          <div className="pt-2">
            <Link
              href="/careers"
              className="kg-btn border-[#dfc798]/55 text-[#dfc798]"
            >
              <span>Join the team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
