import type { MetadataRoute } from "next";
import { origin, pages } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // All pages received new metadata and service links on this date.
  return Object.keys(pages).map(path => ({ url: origin + path, lastModified: "2026-12-31" }));
}
