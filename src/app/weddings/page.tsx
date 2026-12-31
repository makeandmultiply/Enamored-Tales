import { pageMetadata, PageSchema } from "@/data/seo";
import Image from "next/image";
import { WEDDING_STORIES } from "@/data/portfolio";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata = pageMetadata("/weddings");

export default function WeddingsPage() {
  return (
    <>
      <PageSchema path="/weddings" />
      <section className="inner-hero story-hero wedding-index">
        <Image src="/projects/akshata-mandar-wedding-02.webp" alt="Akshata and Mandar sitting together beneath the reception lights" fill preload className="object-cover object-center" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" />
        <div className="relative">
          <div><span className="caption">— &nbsp; Featured</span><h1>Wedding Photography in Mumbai</h1></div>
          <p>We photograph the rituals, people and unscripted moments that give every wedding its own character. Explore real celebrations documented by Enamored Tales.</p>
        </div>
        <a href="#collection" className="scroll-note">Scroll</a>
      </section>
      <section id="collection" className="collection">
        <p className="caption">The stories</p>
        <h2>Every frame. Every film.<br /><em>Every little story.</em></h2>
        <ProjectGrid projects={WEDDING_STORIES} />
      </section>
    </>
  );
}
