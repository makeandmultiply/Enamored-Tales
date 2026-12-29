import Image from "next/image";
import Link from "next/link";
import { StudioPortrait } from "@/components/StudioPortrait";

export const metadata = { title: "About us", description: "Meet Enamored Tales and discover how we photograph and film weddings." };

export default function AboutPage() {
  return (
    <>
      <StudioPortrait about />
      <section className="studio-note">
        <Image src="/projects/0-0.webp" alt="Pranali and Vivek resting on the steps by the water" width={1920} height={1280} />
        <div>
          <h2>Along the <em>water</em></h2>
          <p>Look at the water first. You can see the ripples breaking up the reflection of the steps. Then look at Pranali and Vivek, sitting perfectly still. We held back for this frame to leave room for both.</p>
          <Link className="text-link" href="/weddings/pranali-vivek-pre-wedding">View the collection ↗</Link>
        </div>
      </section>
      <div className="text-center pb-16"><Link className="outline-link" href="/careers">Work with us ↗</Link></div>
    </>
  );
}
