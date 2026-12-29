import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { LotusDivider } from "@/components/LotusDivider";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Curated wedding, engagement, maternity and family photography archive by Enamored Tales.",
};

export default function PortfolioPage() {
  return (
    <div className="paper-surface pt-32 sm:pt-40 pb-20 px-5 sm:px-12">
      <div className="mx-auto max-w-[1550px]">
        <header className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <p className="kg-eyebrow">&infin; Endless Archive</p>
          <h1 className="font-serif text-5xl sm:text-7xl font-light text-[#1e2918]">
            Gallery
          </h1>
          <LotusDivider tone="green" className="max-w-xs mx-auto" />
          <p className="kg-body mx-auto">
            Unscripted rituals, quiet sunlit portraits, and celebrations across
            our favourite projects. Select a photograph to explore its story.
          </p>
        </header>

        <PortfolioGallery />

        <div className="mt-20 pt-14 border-t border-[#1e2918]/15 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-3xl sm:text-4xl text-[#1e2918]">
              Planning a celebration of your own?
            </p>
            <p className="font-body text-sm text-[#1e2918]/75 mt-1">
              Share your wedding dates and destination with our studio.
            </p>
          </div>
          <Link href="/contact" className="kg-btn text-[#1e2918]">
            <span>Check your date</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
