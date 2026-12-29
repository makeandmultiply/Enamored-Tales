import { FilmsShowcase } from "@/components/FilmsShowcase";

export const metadata = {
  title: "Films",
  description: "Engagement reels, pre-wedding films and short films from Enamored Tales.",
};

export default function FilmsPage() {
  return (
    <section className="cinema">
      <header className="cinema-title">
        <span className="caption">Enamored Tales presents</span>
        <h1>Short <em>films</em></h1>
        <p>Five films from engagements, evenings on the beach and the days before a wedding. Turn on the sound to hear each story.</p>
      </header>
      <FilmsShowcase archive />
    </section>
  );
}
