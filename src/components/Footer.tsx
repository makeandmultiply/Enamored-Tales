"use client";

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
      <div className="enquiry-layout">
        <div>
          <h2>Let’s tell <em>your story.</em></h2>
          <a href={`tel:${studio.phoneRaw}`}>{studio.phoneDisplay}</a>
          <a href={`mailto:${studio.email}`}>{studio.email}</a>
          <a href={studio.mapsUrl}>Studio location ↗</a>
        </div>
        {contact ? <a className="outline-link" href={studio.whatsappUrl}>Chat on WhatsApp ↗</a> :
          <form onSubmit={event => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            const lines = Array.from(fields.entries()).filter(([, value]) => value)
              .map(([key, value]) => key + ": " + value);
            window.open(studio.whatsappUrl + "?text=" + encodeURIComponent(["Hello Enamored Tales!", ...lines].join("\n")), "_blank", "noopener,noreferrer");
          }}>
            <label className="col-span-full">Your names<input name="Names" placeholder="First name or both your names" required /></label>
            <label>Celebration<select name="Celebration">{["Wedding", "Engagement", "Pre-wedding", "Portraits", "Maternity", "Baby shower"].map(tag => <option key={tag}>{tag}</option>)}</select></label>
            <label>Coverage<select name="Coverage"><option>Photography and film</option><option>Photography</option><option>Film</option></select></label>
            <label>Event date<input name="Date" type="date" /></label>
            <label>Location<input name="Location" placeholder="City or venue" /></label>
            <details className="col-span-full"><summary>Add a note or extra dates</summary><textarea name="Note" aria-label="Note or extra dates" /></details>
            <button className="col-span-full caption" type="submit">Continue to WhatsApp ↗</button>
            <small className="col-span-full">Review your message in WhatsApp before sending.</small>
          </form>}
      </div>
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
