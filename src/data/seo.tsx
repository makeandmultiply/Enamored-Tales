import type { Metadata } from "next";
import { STUDIO_CONTACT as studio, WEDDING_STORIES } from "./portfolio";

export const origin = "https://enamored-tales.vercel.app";
export const preview = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";
const absolute = (path: string) => new URL(path, origin).href;

type Page = { title: string; description: string; image: string; service?: string };

export const pages: Record<string, Page> = {
  "/": {
    title: "Wedding Photographer in Mumbai | Enamored Tales",
    description: "Enamored Tales is a Mumbai-based wedding photography and cinematography team capturing meaningful moments in timeless photographs and films.",
    image: "/projects/akshata-mandar-wedding-02.webp",
    service: "Wedding photography",
  },
  "/weddings": {
    title: "Wedding Photography in Mumbai | Enamored Tales",
    description: "Explore wedding photography by Enamored Tales in Mumbai, capturing meaningful rituals, genuine emotions and the moments that make every celebration unique.",
    image: "/projects/akshata-mandar-wedding-02.webp",
    service: "Wedding photography",
  },
  "/films": {
    title: "Wedding Cinematography in Mumbai | Enamored Tales",
    description: "Discover wedding cinematography by Enamored Tales in Mumbai. Thoughtful films that preserve the movement, voices and emotions of your celebration.",
    image: "/projects/coast-2.webp",
    service: "Wedding cinematography",
  },
  "/pre-wedding-photography": {
    title: "Pre-Wedding Photographer in Mumbai | Enamored Tales",
    description: "Looking for a pre-wedding photographer in Mumbai? Explore relaxed, story-led couple sessions photographed by Enamored Tales.",
    image: "/projects/0-0.webp",
    service: "Pre-wedding photography",
  },
  "/engagement-photography": {
    title: "Engagement Photographer in Mumbai | Enamored Tales",
    description: "Explore engagement photography in Mumbai by Enamored Tales, capturing meaningful family moments and the joy around your celebration.",
    image: "/projects/2_31.webp",
    service: "Engagement photography",
  },
  "/about": {
    title: "About Enamored Tales | Wedding Photography & Films",
    description: "Discover Enamored Tales, a Mumbai-based photography and cinematography brand capturing weddings, engagements and meaningful visual stories.",
    image: "/projects/5-0.webp",
  },
  "/contact": {
    title: "Contact Enamored Tales | Mumbai Wedding Photography",
    description: "Get in touch with Enamored Tales for wedding photography, cinematography and creative photography enquiries in Mumbai.",
    image: "/projects/0-0.webp",
  },
  "/portfolio": {
    title: "Photography Gallery | Enamored Tales",
    description: "Browse the Enamored Tales gallery by celebration, from weddings and engagements to couple portraits, maternity sessions and baby showers.",
    image: "/projects/ujwala-madhur-20.webp",
  },
  "/privacy": {
    title: "Privacy Policy | Enamored Tales",
    description: "How Enamored Tales handles information you share when you contact the studio about photography or films.",
    image: "/projects/0-0.webp",
  },
  "/terms": {
    title: "Terms & Conditions | Enamored Tales",
    description: "Read the terms for viewing Enamored Tales photography and films, image permissions and booking enquiries.",
    image: "/projects/0-0.webp",
  },
};

for (const story of WEDDING_STORIES) {
  pages["/weddings/" + story.slug] = {
    title: story.couple + " | " + story.title + " | Enamored Tales",
    description: story.excerpt,
    image: story.coverImage,
  };
}

export function pageMetadata(path: string): Metadata {
  const { title, description, image } = pages[path];
  const images = [absolute(image)];
  return {
    title, description, alternates: { canonical: absolute(path) },
    robots: { index: !preview, follow: true, googleBot: { index: !preview, "max-image-preview": "large" } },
    openGraph: { type: "website", locale: "en_IN", siteName: studio.brand, url: absolute(path), title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const organization = { "@id": absolute("/#studio") };
const website = { "@id": absolute("/#website") };
const areaServed = { "@type": "City", name: "Mumbai", containedInPlace: {
  "@type": "State", name: "Maharashtra", containedInPlace: { "@type": "Country", name: "India" },
} };

export function PageSchema({ path }: { path: string }) {
  const { title, description, image, service } = pages[path];
  const url = absolute(path);
  const trail = path === "/" ? ["/"] : path.startsWith("/weddings/") ? ["/", "/weddings", path] : ["/", path];
  const graph = [
    { "@type": "Organization", ...organization, name: studio.brand, url: absolute("/"),
      telephone: studio.phoneRaw, email: studio.email, areaServed,
      sameAs: [studio.instagramUrl, studio.mapsUrl] },
    { "@type": "WebSite", ...website, name: studio.brand, url: absolute("/"), publisher: organization },
    { "@type": "WebPage", "@id": url + "#page", url, name: title, description,
      image: absolute(image), isPartOf: website, inLanguage: "en-IN",
      ...(trail.length > 1 && { breadcrumb: { "@id": url + "#breadcrumbs" } }),
      ...(service && { mainEntity: { "@type": "Service", serviceType: service, name: service + " in Mumbai",
        provider: organization, areaServed, url } }) },
    ...(trail.length > 1 ? [{ "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
      itemListElement: trail.map((item, i) => ({ "@type": "ListItem", position: i + 1,
        name: item === "/" ? "Home" : pages[item].title.split(" | ")[0], item: absolute(item) })) }] : []),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
  }} />;
}
