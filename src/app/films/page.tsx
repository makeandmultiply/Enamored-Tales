import { pageMetadata, PageSchema } from "@/data/seo";
import { FilmsShowcase } from "@/components/FilmsShowcase";

export const metadata = pageMetadata("/films");

export default function FilmsPage() {
  return (
    <section className="cinema">
      <PageSchema path="/films" />
      <header className="cinema-title">
        <span className="caption">Enamored Tales presents</span>
        <h1>Wedding Cinematography <em>in Mumbai</em></h1>
        <p>Our wedding films preserve the movement, voices and emotions of your celebration in a cinematic story you can revisit.</p>
      </header>
      <FilmsShowcase archive />
    </section>
  );
}
