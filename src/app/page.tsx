import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { FeaturedStoriesCarousel } from "@/components/FeaturedStoriesCarousel";
import { FilmsShowcase } from "@/components/FilmsShowcase";
import { HomeFolioWall } from "@/components/HomeFolioWall";
import { StudioPortrait } from "@/components/StudioPortrait";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section id="folio" className="paper-surface">
        <div className="studio-intro">
          <h2>Enamored Tales <span lang="mr">एनामर्ड टेल्स</span></h2>
          <p>There’s a part of your wedding you’ll never see from where you stand.</p>
          <p>Your parents watching from the front row. Friends trying to keep a secret. A hand reaching for yours before the music starts.</p>
          <p>We photograph and film those moments alongside the rituals, from the first quiet morning together to the last dance.</p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <Link className="text-link" href="/about">Meet the studio</Link>
            <Link className="text-link" href="/weddings">Explore our stories ↗</Link>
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
