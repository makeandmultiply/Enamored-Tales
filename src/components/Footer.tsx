"use client";

import Image from "next/image";
import { WhatsAppForm } from "./WhatsAppForm";
import Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDIO_CONTACT as studio } from "@/data/portfolio";

export function Footer() {
  const contact = usePathname() === "/contact";

  function scrollToTop() {
    const lenis = Lenis.get(document.documentElement);
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo(0, 0);
  }

  return (
    <footer id="enquire" className="studio-footer">
      <Image src="/projects/14-1.webp" alt="" fill sizes="100vw" className="footer-photo" />
      <div className="enquiry-layout">
        <div>
          <h2>Let’s tell <em>your story.</em></h2>
          <a href={`tel:${studio.phoneRaw}`}>{studio.phoneDisplay}</a>
          <a href={`mailto:${studio.email}`}>{studio.email}</a>
          <p>Mumbai, Maharashtra, India</p>
          <a href={studio.mapsUrl} target="_blank" rel="noopener noreferrer">Find Us on Google ↗</a>
        </div>
        {contact ? <a className="outline-link" href={studio.whatsappUrl}>Chat on WhatsApp ↗</a> :
          <WhatsAppForm>
            <label className="col-span-full">Your names<input name="Names" autoComplete="name" maxLength={100} placeholder="First name or both your names" required /></label>
            <label>Celebration<select name="Celebration">{["Wedding", "Engagement", "Pre-wedding", "Portraits", "Maternity", "Baby shower"].map(tag => <option key={tag}>{tag}</option>)}</select></label>
            <label>Coverage<select name="Coverage"><option>Photography and film</option><option>Photography</option><option>Film</option></select></label>
            <label>Event date<input name="Date" type="date" /></label>
            <label>Location<input name="Location" maxLength={120} placeholder="City or venue" /></label>
            <details className="col-span-full"><summary>Add a note or extra dates</summary><textarea name="Note" maxLength={600} aria-label="Note or extra dates" /></details>
          </WhatsAppForm>}
      </div>
      <nav className="foot-links caption" aria-label="Photography and films">
        <Link href="/weddings">Wedding stories</Link>
        <Link href="/pre-wedding-photography">Pre-wedding photography</Link>
        <Link href="/engagement-photography">Engagement photography</Link>
        <Link href="/films">Wedding films</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="foot-links caption">
        <Link href="/">Enamored Tales</Link>
        <a href={studio.instagramUrl}>Instagram ↗</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <button onClick={scrollToTop}>Back to top ↑</button>
      </div>
    </footer>
  );
}
