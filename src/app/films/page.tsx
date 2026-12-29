import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FilmsShowcase } from "@/components/FilmsShowcase";
import { LotusDivider } from "@/components/LotusDivider";
import { STUDIO_CONTACT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Films",
  description:
    "Wedding teasers, documentary films, and engagement reels crafted by Enamored Tales Photo & Films.",
};

export default function FilmsPage() {
  return (
    <>
      <section className="moss-surface kg-section kg-section-dark">
        <div className="mx-auto max-w-[1500px] pt-16">
          <header className="mb-14 text-center text-[#f1ebd8]">
            <p className="mb-4 font-mono text-xs tracking-[.22em] text-[#dfc798] uppercase">Moving pictures</p>
            <h1 className="font-serif text-6xl sm:text-8xl">Films</h1>
          </header>
          <FilmsShowcase />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="paper-surface kg-section text-center border-t border-[#1e2918]/15">
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="kg-eyebrow">New Releases</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1e2918] font-light">
            Every film, as it&apos;s released.
          </h2>
          <LotusDivider tone="green" className="max-w-xs mx-auto" />
          <p className="kg-body mx-auto">
            Follow our latest reels and full teasers on Instagram, or tell us
            about your upcoming wedding and the next film could be yours.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="kg-btn text-[#1e2918]"
            >
              <span>Follow {STUDIO_CONTACT.instagramHandle}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="kg-btn bg-[#1e2918] text-[#f1ebd8] border-[#1e2918]"
            >
              <span>Check your date</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
