import { WEDDING_STORIES } from "@/data/portfolio";
import { ProjectGrid } from "./ProjectGrid";

const selection = [
  "pink-and-marigold", "pranali-vivek-pre-wedding", "sampada",
  "after-dark", "civil-wedding", "saurabh-pradnya",
  "kalyani-akshay", "sp-wedding", "nikhil-ritika",
];

export function HomeFolioWall() {
  const projects = selection.map(slug => WEDDING_STORIES.find(story => story.slug === slug)!);
  return <ProjectGrid projects={projects} mosaic />;
}
