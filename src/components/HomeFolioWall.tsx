import { WEDDING_STORIES } from "@/data/portfolio";
import { ProjectGrid } from "./ProjectGrid";

const selection = [
  "ujwala-madhur", "pranali-vivek-pre-wedding", "sampada",
  "after-dark", "akshata-mandar-wedding", "saurabh-pradnya",
  "akshata-mandar-engagement", "sp-wedding", "nikhil-ritika",
];

export function HomeFolioWall() {
  const projects = selection.map(slug => WEDDING_STORIES.find(story => story.slug === slug)!);
  return <ProjectGrid projects={projects} mosaic />;
}
