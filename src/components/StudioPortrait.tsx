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
        <p className="caption">Wedding photography &amp; films</p>
        <p>We began by photographing friends. Knowing the people in front of our cameras made it easier to spot the small gestures that meant the most to them.</p>
        <p>That’s still where we start. Before we pick up a camera, we ask who you want beside you, which rituals matter to your family, and what you’re looking forward to most.</p>
        {about ? <a className="text-link" href={STUDIO_CONTACT.instagramUrl}>{STUDIO_CONTACT.instagramHandle} ↗</a>
          : <Link className="text-link" href="/about">About the studio ↗</Link>}
      </div>
      <figure>
        <Image src="/projects/5-0.webp" alt="The couple laughing together in a black and white portrait from After Dark"
          fill priority={about} sizes="(max-width: 720px) 100vw, 50vw" className="object-cover" />
      </figure>
    </section>
  );
}
