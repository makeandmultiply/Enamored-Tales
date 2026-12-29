import { WEDDING_STORIES } from "@/data/portfolio";
import { ProjectGrid } from "./ProjectGrid";

const selection = ["pranali-vivek-pre-wedding", "after-dark", "civil-wedding",
  "pink-and-marigold", "gateway", "saurabh-pradnya"];

export function HomeFolioWall() {
  const projects = selection.map(slug => WEDDING_STORIES.find(story => story.slug === slug)!);
  return (
    <div className="mt-16">
      <ProjectGrid projects={projects} />
    </div>
  );
}
