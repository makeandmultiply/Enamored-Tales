import type { MetadataRoute } from "next";
import { origin } from "@/data/seo";

export default function robots(): MetadataRoute.Robots {
  // Crawlers must be able to read preview noindex directives.
  return { rules: { userAgent: "*", allow: "/" }, sitemap: origin + "/sitemap.xml" };
}
