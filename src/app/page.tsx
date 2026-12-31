import { pageMetadata, PageSchema } from "@/data/seo";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { FeaturedStoriesCarousel } from "@/components/FeaturedStoriesCarousel";
import { FilmsShowcase } from "@/components/FilmsShowcase";
import { HomeFolioWall } from "@/components/HomeFolioWall";
import { StudioPortrait } from "@/components/StudioPortrait";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <PageSchema path="/" />
      <HomeHero />
      <section id="folio" className="paper-surface">
        <div className="studio-intro">
          <h2>Enamored Tales <span lang="mr">एनामर्ड टेल्स</span></h2>
          <p>Every Love Story Deserves to Be Remembered.</p>
          <p>From a glance across the mandap to your parents watching from the front row, we capture the moments that make the celebration yours.</p>
          <p>Looking for a wedding photographer in Mumbai? Start with a story below.</p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <Link className="text-link" href="/weddings">Explore Wedding Stories</Link>
            <Link className="text-link" href="/contact">Check Your Date</Link>
          </div>
        </div>
        <HomeFolioWall />
        <div className="text-center pt-10">
          <Link className="outline-link" href="/portfolio">View the photo gallery</Link>
        </div>
      </section>
      <FeaturedStoriesCarousel />
      <section id="films" className="cinema">
        <div className="chapter">
          <div><h2>Films</h2><p>Five films, from a proposal under the lights to a walk along the shore.</p></div>
          <Link href="/films" className="outline-link">View all films</Link>
        </div>
        <FilmsShowcase />
      </section>
      <StudioPortrait />
    </>
  );
}
