import { pageMetadata, PageSchema } from "@/data/seo";
import Image from "next/image";
import Link from "next/link";
import { StudioPortrait } from "@/components/StudioPortrait";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <>
      <PageSchema path="/about" />
      <StudioPortrait about />
      <section className="studio-note">
        <Image src="/projects/0-0.webp" alt="Pranali and Vivek resting on the steps by the water" sizes="(max-width:720px) 100vw, 50vw" width={1920} height={1280} />
        <div>
          <h2>Along the <em>water</em></h2>
          <p>Look at the water first. You can see the ripples breaking up the reflection of the steps. Then look at Pranali and Vivek, sitting perfectly still. We held back for this frame to leave room for both.</p>
          <Link className="text-link" href="/pre-wedding-photography">Explore pre-wedding photography ↗</Link>
        </div>
      </section>
    </>
  );
}
