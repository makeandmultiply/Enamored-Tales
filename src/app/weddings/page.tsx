import Image from "next/image";
import { WEDDING_STORIES } from "@/data/portfolio";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata = {
  title: "Featured Stories",
  description: "Weddings, engagements, portraits and family celebrations by Enamored Tales.",
};

export default function WeddingsPage() {
  return (
    <>
      <section className="inner-hero story-hero">
        <Image src="/projects/akshata-mandar-wedding-02.webp" alt="Akshata and Mandar sitting together beneath the reception lights" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="relative">
          <div><span className="caption">— &nbsp; Featured</span><h1>Stories</h1></div>
          <p>Some days begin with a ring. Others start with a walk by the water. Here’s how each one unfolded.</p>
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
