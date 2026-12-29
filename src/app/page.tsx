import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroVideo } from "@/components/HeroVideo";
import { FeaturedStoriesCarousel } from "@/components/FeaturedStoriesCarousel";
import { FilmsShowcase } from "@/components/FilmsShowcase";
import { HomeFolioWall } from "@/components/HomeFolioWall";
import { BrandLogo } from "@/components/BrandLogo";
import { LotusDivider } from "@/components/LotusDivider";
import { SCRIPT_SIGNATURES, STUDIO_CONTACT } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <section className="home-hero relative isolate flex h-[100svh] min-h-[540px] items-end overflow-hidden bg-[#141c10] text-[#f1ebd8]">
        <HeroVideo />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,16,10,.48),transparent_28%,transparent_43%,rgba(9,14,8,.84))]" />
        <div className="relative w-full px-6 pb-12 sm:px-12 lg:px-[7vw] lg:pb-[9vh]">
          <p className="font-mono text-[10px] uppercase tracking-[0.23em] sm:text-xs">
            Enamored Tales &mdash; Films &amp; Photography
          </p>
          <h1 className="mt-4 mb-7 font-serif text-5xl font-light leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Stories in Their{" "}
            <em className="block text-[#efdab1] sm:inline">Truest Form.</em>
          </h1>
          <div className="flex flex-wrap items-center gap-5 pr-12 sm:gap-8">
            <Link href="/contact" className="kg-glass-btn">
              Check your date <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#films" className="font-mono text-xs uppercase tracking-widest hover:underline">
              Watch films
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Studio Introduction & Photo Wall (mirrors kissago.in kg-folio-section) */}
      <section id="folio" className="paper-surface kg-section">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="kg-eyebrow">Photo &amp; Films Studio</p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#1e2918] leading-[1.08]">
                <em>Enamored</em>, a devotion to tales told gently, honestly,
                and without artifice.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="kg-body">
                We believe weddings are best told as they are—warm, a little
                chaotic, and beautifully real. From quiet morning Haldi laughter
                to twilight vows beneath sandstone arches, we preserve fleeting
                gestures as heirloom photographs and cinema.
              </p>
              <Link href="/portfolio" className="kg-btn text-[#1e2918]">
                <span>View the photo gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <HomeFolioWall />
        </div>
      </section>

      {/* 3. Featured Stories Showcase (mirrors kissago.in kg-featured) */}
      <FeaturedStoriesCarousel />

      {/* 4. Dark Moss Films Section (mirrors kissago.in kg-films-section) */}
      <section id="films" className="moss-surface kg-section kg-section-dark">
        <div className="mx-auto max-w-[1500px]">
          <div className="kg-section-head">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
                Moving Pictures
              </p>
              <h2 className="kg-heading text-[#f1ebd8]">
                <em>Films</em>
              </h2>
              <p className="font-body text-[#f1ebd8]/80 max-w-xl font-light leading-relaxed">
                Every celebration has a story that deserves to be relived. These
                films bring together the sounds, emotions and raw moments that
                make every wedding special in its own way.
              </p>
            </div>

            <Link
              href="/films"
              className="kg-btn border-[#dfc798]/55 text-[#dfc798]"
            >
              <span>View all films</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FilmsShowcase />
        </div>
      </section>

      {/* 5. The People Behind the Stories (mirrors kissago.in kg-home-team) */}
      <section className="paper-surface kg-section">
        <div className="mx-auto max-w-[1500px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 relative aspect-[4/5] overflow-hidden bg-[#1e2918]/10">
            <Image
              src="/projects/5-3.webp"
              alt="Bride in orange silk lit from the side"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-6 max-w-2xl">
            <div className="flex items-center gap-4">
              <BrandLogo tone="green" className="h-10 sm:h-12" />
              <p className="kg-eyebrow">About the Studio</p>
            </div>
            <h2 className="kg-heading text-[#1e2918]">
              The People Behind <em>the Stories.</em>
            </h2>
            <div className="border-t border-[#1e2918]/15 pt-6 space-y-4">
              <p className="kg-body">
                Enamored Tales began with a shared obsession for unhurried
                storytelling—listening closely to families, moving silently
                through sacred rituals, and letting honest human emotion lead
                every frame.
              </p>
              <p className="kg-body">
                We take on a thoughtful number of celebrations each season so
                every couple receives personal attention from the first call to
                the final heirloom archive.
              </p>
            </div>
            <Link href="/about" className="kg-who-link">
              <span>Know about us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Multilingual & Closing CTA Band (mirrors kissago.in kg-cta-tongues) */}
      <section className="moss-surface kg-section text-center border-t border-[#dfc798]/15">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[#dfc798]/70 font-serif text-xl sm:text-2xl">
            {SCRIPT_SIGNATURES.map((label, idx) => (
              <span
                data-reveal
                key={label}
                className={
                  idx === 0 ? "text-[#f1ebd8] font-medium" : "opacity-75"
                }
              >
                {label}
              </span>
            ))}
          </div>

          <LotusDivider tone="gold" className="max-w-md mx-auto" />

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-light text-[#f1ebd8] leading-[1.08]">
            Rooted in India, capturing love stories{" "}
            <em className="italic text-[#dfc798]">worldwide.</em>
          </h2>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#dfc798]/85">
            {STUDIO_CONTACT.tagline}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="kg-glass-btn">
              <span>Check your date</span>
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
