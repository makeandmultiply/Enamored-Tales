// Run against a production build with SITE_URL=http://localhost:3000 node --test tests/seo.test.mjs
import assert from "node:assert/strict";
import test from "node:test";

const local = process.env.SITE_URL || "http://localhost:3000";
const publicSite = "https://enamored-tales.vercel.app";
const profile = "https://share.google/4ILzPl01IKxTGJdrn";

test("legacy URLs go straight to their canonical pages", async () => {
  for (const [path, target] of [["/stories", "/weddings"], ["/inquire", "/contact"]]) {
    const response = await fetch(local + path, { redirect: "manual" });
    assert.equal(response.status, 308);
    assert.equal(response.headers.get("location"), target);
  }
});

test("every published page has a consistent server-rendered identity", async () => {
  const robots = await (await fetch(local + "/robots.txt")).text();
  assert.ok(robots.includes("Sitemap: " + publicSite + "/sitemap.xml"));
  const xml = await (await fetch(local + "/sitemap.xml")).text();
  const locations = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
  assert.equal(new Set(locations).size, locations.length);
  for (const path of ["/", "/weddings", "/about", "/films", "/contact", "/portfolio",
    "/engagement-photography", "/pre-wedding-photography"]) {
    assert.ok(locations.includes(publicSite + path), path);
  }

  const titles = new Set();
  const descriptions = new Set();
  for (const canonical of locations) {
    const { origin, pathname } = new URL(canonical);
    assert.equal(origin, publicSite);
    assert.equal(canonical, origin + pathname);
    const response = await fetch(local + pathname, { redirect: "manual" });
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, pathname);
    if (pathname === "/") assert.ok(html.includes("Stories in their <em>truest form.</em>"));
    const href = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(href).href, canonical, pathname);
    assert.ok(html.includes('href="' + profile + '"'), pathname);
    assert.match(html, /name="robots" content="index, follow"/);
    for (const name of ["description", "og:title", "og:description", "og:image", "twitter:card"]) {
      assert.ok(html.includes('="' + name + '" content="'), pathname + " " + name);
    }
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
    assert.equal(data["@context"], "https://schema.org");
    const nodes = Object.fromEntries(data["@graph"].map(node => [node["@type"], node]));
    assert.equal(nodes.WebPage.url, canonical);
    assert.equal(nodes.WebPage.isPartOf["@id"], nodes.WebSite["@id"]);
    assert.equal(nodes.WebSite.publisher["@id"], nodes.Organization["@id"]);
    assert.ok(nodes.Organization.sameAs.includes(profile));
    if (pathname !== "/") assert.equal(nodes.BreadcrumbList.itemListElement.at(-1).item, canonical);
    if (["/", "/weddings", "/films", "/pre-wedding-photography", "/engagement-photography"].includes(pathname)) {
      assert.equal(nodes.WebPage.mainEntity["@type"], "Service");
      assert.equal(nodes.WebPage.mainEntity.areaServed.name, "Mumbai");
    }
    titles.add(nodes.WebPage.name);
    descriptions.add(nodes.WebPage.description);
  }
  assert.equal(titles.size, locations.length);
  assert.equal(descriptions.size, locations.length);
});
