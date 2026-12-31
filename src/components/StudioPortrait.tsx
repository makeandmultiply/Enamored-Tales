import Image from "next/image";
import Link from "next/link";
import { STUDIO_CONTACT } from "@/data/portfolio";

export function StudioPortrait({ about = false }: { about?: boolean }) {
  const Title = about ? "h1" : "h2";
  return (
    <section className="studio-portrait">
      <div>
        <p className="caption">Behind the camera</p>
        <Title>Enamored <em>Tales</em></Title>
        {about ? <>
          <h2 className="studio-belief">Every Love Story Deserves to Be Remembered.</h2>
          <p>At Enamored Tales, we believe every moment has a story worth preserving. Based in Mumbai, we photograph and film weddings and engagements, paying attention to the connections between people.</p>
          <p>We bring the same care with light and composition to commercial photography, architecture and interiors, showing how a space looks and how it’s used.</p>
          <p className="caption">WE DREAM. WE CREATE. WE CAPTURE.</p>
        </> : <>
        <p className="caption">Wedding photography &amp; films</p>
        <p>We began by photographing friends. Knowing the people in front of our cameras made it easier to spot the small gestures that meant the most to them.</p>
        <p>That’s still where we start. Before we pick up a camera, we ask who you want beside you, which rituals matter to your family, and what you’re looking forward to most.</p>
        </>}
        {about ? <a className="text-link" href={STUDIO_CONTACT.instagramUrl}>{STUDIO_CONTACT.instagramHandle} ↗</a>
          : <Link className="text-link" href="/about">About the studio ↗</Link>}
      </div>
      <figure>
        <Image src="/projects/5-0.webp" alt="The couple laughing together in a black and white portrait from After Dark"
          fill preload={about} sizes="(max-width: 720px) 100vw, 50vw" className="object-cover" />
      </figure>
    </section>
  );
}
