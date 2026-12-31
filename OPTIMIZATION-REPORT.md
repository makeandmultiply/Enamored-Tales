# Enamored Tales website optimization

31 December 2026 · Review branch `review/mumbai-seo-performance` · Baseline `4685870`

## Scope and decisions

The changes keep the homepage opening film, “Stories in their truest form.” heading, first-scroll reveal, green palette, display fonts, photo grid, featured carousel and two-row reel. The supporting line and studio introduction now place the work in Mumbai. The two introductory links read “Explore Wedding Stories” and “Check Your Date”. The About page includes the studio identity and brand line. The Contact page answers three questions on location, combined coverage and date enquiries.

| Search target | Page | Portfolio and links |
| --- | --- | --- |
| Wedding Photographer in Mumbai | `/` | Wedding stories, gallery, films, studio and enquiry links, plus service navigation |
| Wedding Photography in Mumbai | `/weddings` | Original 19-project collection with direct album links |
| Pre-Wedding Photographer in Mumbai | `/pre-wedding-photography` | Pranali & Vivek plus By the Sea, clearly identified as a portrait series |
| Wedding Cinematography in Mumbai | `/films` | Five films with corresponding albums |
| Engagement Photographer in Mumbai | `/engagement-photography` | All six engagement stories with links to films and enquiries |
| Commercial Photographer in Mumbai | Deferred | No commercial or architectural projects were identifiable in the supplied collection. About and Contact describe the service. A separate page needs authentic examples and project context. |

The shared footer links to both service collections, wedding stories, films and Contact. The wedding index keeps its original project URLs, and albums retain the next-story link. The gallery filters remain on one canonical URL. No new location pages, ratings, invented venues, package details or delivery promises were added.

## Business verification and enquiries

- The studio card in the project confirms +91 91376 41230, enamoredtales@gmail.com and the Instagram handle @enamored_tales_. The WhatsApp destination uses the same digits. Mumbai, Maharashtra, India comes from the owner’s brief.
- The [approved profile](https://share.google/4ILzPl01IKxTGJdrn) returned HTTP 200 after redirecting to a Google result for Enamored_Tales. The link now appears in the full menu, every footer, Contact and the Organization identity. One old shared Maps destination was replaced in the contact data. An archived business-card JPG contains the original printed URL. It is not used as a website link. No listing was edited or authenticated.
- The old Contact form set a success flag without a submission request. No backend or mail provider was connected. Both forms now validate entries locally, prepare an encoded WhatsApp draft, disable repeat preparation until an edit, and provide a direct link with an email fallback. Opening that link passes the details to WhatsApp. Visitors press Send there. No website database, CRM or delivery acknowledgement is involved.
- Tests used dummy inputs and inspected the destination and message without sending. Delivery, mailbox ownership, phone reachability and the WhatsApp account still need an owner test. The privacy text explains the handoff.

## Technical implementation

- One server-side catalogue supplies title, description, canonical, social cards, index policy and structured data. The canonical base is [the supplied production site](https://enamored-tales.vercel.app/). The document language is en-IN. The social image on each project is its own cover.
- The generated sitemap lists 29 canonical pages with the date of this shared metadata and layout revision. Update that date per page after future material edits. Robots allows public pages and assets and advertises the production sitemap. Vercel previews have noindex metadata and an X-Robots-Tag header. Verify the header on a hosted preview. Arbitrary staging hosts need equivalent configuration.
- The redirects from `/stories` to `/weddings` and `/inquire` to `/contact` are direct HTTP 308 responses. They are excluded from the sitemap.
- JSON-LD connects Organization, WebSite and WebPage, with BreadcrumbList below the homepage and Service on the homepage and four supported service routes. Area served is Mumbai. No physical LocalBusiness address, map coordinates, reviews or ratings were inferred. Validation here checks parsing, types, identifiers, hierarchy and page consistency. It does not certify Google rich-result eligibility.
- Next Image now supplies responsive AVIF and WebP at quality 85, with reserved layout space, contextual sizes and selected high-priority covers. Below-fold images remain lazy. Original WebP files are unchanged. Gallery category images now have descriptive alternatives. Curated captions are retained, while uncaptioned album frames still use a project name, story and frame number. A descriptive review of every such frame remains open.
- The phone film uses the original 720 × 1500 framing, duration and audio in a fast-start MP4 of 4,228,392 bytes, down from 7,648,182 bytes. The original remains available. A responsive poster avoids fetching both opening stills on phones. Film posters are requested near the viewport. Players use preload none, muted viewport playback, reduced-motion handling and pause outside the viewing area.
- Image, video and project asset responses use one day of browser caching with a seven-day stale-while-revalidate window. Business text, HTML and enquiries have no new long-lived cache policy. Fonts use one combined Fontshare stylesheet and fewer fallback weights. Unused section styles were removed. A logo icon replaces the missing favicon request. The footer background now loads as a lazy image.
- Keyboard focus styles, tap areas, input sizing, heading order, animation contrast and project-film overflow were adjusted. The application package manifest and lockfile are unchanged. Lighthouse and Playwright ran from an ignored QA directory.

## Measured performance

Lighthouse 13.9.1 ran locally in headless Chrome 159 on local production builds with mobile and desktop presets. Each row uses one navigation per build. These are individual observations. The initial version was commit 4685870. The first optimized pass preceded the last contrast changes. The final pass followed browser QA, so server image caches may be warmer. Browser throttling, CPU load and cache state affect the numbers. The numbers describe the local lab environment. There is no baseline for the new services.

| Path | Device | Baseline perf | First pass perf | Final perf | Accessibility | SEO | Best practices | Baseline LCP (s) | Final LCP (s) | CLS | TBT (ms) | Baseline MB | Final MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | mobile | 67 | 80 | 72 | 100 | 100 | 100 | 12.69 | 3.69 | 0 | 663 | 10.46 | 4.52 |
| / | desktop | 89 | 98 | 98 | 100 | 100 | 100 | 2.04 | 0.86 | 0 | 45 | 9.32 | 6.44 |
| /weddings | mobile | 99 | 81 | 98 | 100 | 100 | 100 | 0.87 | 1.04 | 0.015 | 139 | 3.24 | 0.83 |
| /weddings | desktop | 97 | 100 | 100 | 100 | 100 | 100 | 0.23 | 0.34 | 0 | 24 | 3.03 | 0.88 |
| /films | mobile | 75 | 83 | 94 | 100 | 100 | 100 | 5.49 | 2.66 | 0.023 | 173 | 8.95 | 8.89 |
| /films | desktop | 98 | 100 | 99 | 100 | 100 | 100 | 1.01 | 0.67 | 0.008 | 11 | 9.47 | 7.63 |
| /about | mobile | 94 | 87 | 96 | 100 | 100 | 100 | 2.94 | 1.40 | 0.001 | 232 | 1.25 | 0.59 |
| /about | desktop | 99 | 100 | 100 | 100 | 100 | 100 | 0.59 | 0.38 | 0.001 | 11 | 1.25 | 0.69 |
| /contact | mobile | 99 | 98 | 94 | 100 | 100 | 100 | 0.82 | 0.99 | 0 | 285 | 0.87 | 0.54 |
| /contact | desktop | 98 | 99 | 99 | 100 | 100 | 100 | 0.83 | 0.34 | 0.012 | 28 | 1.15 | 0.64 |
| /pre-wedding-photography | mobile | — | 95 | 93 | 100 | 100 | 100 | — | 1.81 | 0 | 308 | — | 0.60 |
| /pre-wedding-photography | desktop | — | 99 | 100 | 100 | 100 | 100 | — | 0.43 | 0 | 17 | — | 0.69 |
| /engagement-photography | mobile | — | 90 | 87 | 100 | 100 | 100 | — | 1.52 | 0 | 505 | — | 0.74 |
| /engagement-photography | desktop | — | 99 | 100 | 100 | 100 | 100 | — | 0.40 | 0.001 | 53 | — | 0.84 |

Mobile homepage transfer fell from 10.46 MB to 4.72 MB on the first optimized run. The corresponding LCP went from 12.69 s to 3.69 s. This was still above 2.5 s. The first mobile wedding index and About performance scores fell from 99 to 81 and 94 to 87, even as transferred bytes fell. Total blocking time rose from 99 to 753 ms and from 86 to 428 ms, respectively. Retest with the production image CDN and real devices before drawing conclusions about CPU cost.

In the final mobile home trace, Lighthouse identified the ET monogram as the LCP element. Its network request completed quickly, with most of its delay occurring before paint. The opening animation was retained. Profile paint timing on a physical phone and the production CDN before changing this brand sequence. The film archive still transfers video when the first film enters the viewport. Compare adaptive delivery on constrained connections if it remains slow.

Final runs over 2.5 s LCP — /films (mobile), / (mobile). Final runs over 0.1 CLS — none. Final performance scores below baseline — /contact (mobile), /weddings (mobile). TBT measures blocking during loading. It cannot establish the 200 ms INP target. Use real interactions and field data for INP.

## Server-rendered metadata inventory

| Path | Exact title | Exact description | H1 |
| --- | --- | --- | --- |
| / | Wedding Photographer in Mumbai \| Enamored Tales | Enamored Tales is a Mumbai-based wedding photography and cinematography team capturing meaningful moments in timeless photographs and films. | Stories in their truest form. |
| /weddings | Wedding Photography in Mumbai \| Enamored Tales | Explore wedding photography by Enamored Tales in Mumbai, capturing meaningful rituals, genuine emotions and the moments that make every celebration unique. | Wedding Photography in Mumbai |
| /films | Wedding Cinematography in Mumbai \| Enamored Tales | Discover wedding cinematography by Enamored Tales in Mumbai. Thoughtful films that preserve the movement, voices and emotions of your celebration. | Wedding Cinematography in Mumbai |
| /pre-wedding-photography | Pre-Wedding Photographer in Mumbai \| Enamored Tales | Looking for a pre-wedding photographer in Mumbai? Explore relaxed, story-led couple sessions photographed by Enamored Tales. | Pre-Wedding Photographer in Mumbai |
| /engagement-photography | Engagement Photographer in Mumbai \| Enamored Tales | Explore engagement photography in Mumbai by Enamored Tales, capturing meaningful family moments and the joy around your celebration. | Engagement Photographer in Mumbai |
| /about | About Enamored Tales \| Wedding Photography & Films | Discover Enamored Tales, a Mumbai-based photography and cinematography brand capturing weddings, engagements and meaningful visual stories. | Enamored Tales |
| /contact | Contact Enamored Tales \| Mumbai Wedding Photography | Get in touch with Enamored Tales for wedding photography, cinematography and creative photography enquiries in Mumbai. | Let's Check Your Date. |
| /portfolio | Photography Gallery \| Enamored Tales | Browse the Enamored Tales gallery by celebration, from weddings and engagements to couple portraits, maternity sessions and baby showers. | Photography gallery |
| /privacy | Privacy Policy \| Enamored Tales | How Enamored Tales handles information you share when you contact the studio about photography or films. | Privacy Policy |
| /terms | Terms & Conditions \| Enamored Tales | Read the terms for viewing Enamored Tales photography and films, image permissions and booking enquiries. | Terms & Conditions |
| /weddings/akshata-mandar-engagement | Akshata & Mandar \| A ring between two smiles \| Enamored Tales | On a tree-lined path, Akshata wears a bright pink sari edged in green. Later, beneath a canopy of flowers, Mandar takes her hand. For one photograph they hold their rings up between them. | Akshata & Mandar |
| /weddings/ujwala-madhur | Ujwala & Madhur \| Red silk in the garden \| Enamored Tales | Ujwala’s red blouse and Madhur’s red turban stand out against the dark garden. After the garlands and the wedding rituals, the two return for portraits in blush and black. | Ujwala & Madhur |
| /weddings/akshata-mandar-wedding | Akshata & Mandar \| Wedding and reception \| Enamored Tales | Pink silk and a cream wedding turban give way to teal and midnight blue. At the reception, Akshata and Mandar take a seat together under a curtain of golden lights. | Akshata & Mandar |
| /weddings/kalyani-akshay | Kalyani & Akshay \| A ring among the flowers \| Enamored Tales | Kalyani and Akshay begin under the trees, in coral and white. At the celebration, Kalyani wears emerald green. Against a wall of white flowers, Akshay takes her hand and gets down on one knee. | Kalyani & Akshay |
| /weddings/civil-wedding | A Civil Wedding \| Beneath the banyan \| Enamored Tales | The bride’s red sari stands out against the whitewashed trunk of a banyan. From the shade of the tree, the couple make their way up the steps. Later, with garlands around their necks, they turn towards each other and smile. | A Civil Wedding |
| /weddings/pranali-vivek-pre-wedding | Pranali & Vivek \| Along the water \| Enamored Tales | Pranali and Vivek sit by the steps, their reflections rippling just below them. By nightfall they’re running across the sand with sparklers in hand. | Pranali & Vivek |
| /weddings/saurabh-pradnya | Saurabh & Pradnya \| A change of colour \| Enamored Tales | The deep teal of Pradnya’s sari almost disappears into the leaves. Inside, the pair trade those cool greens for bright red silk and a curtain of lights. | Saurabh & Pradnya |
| /weddings/pink-and-marigold | Pink & Marigold \| Before the ceremony \| Enamored Tales | A pink turban and a matching sari border tie these portraits together. A dog by the water gives the groom a reason to break his pose. | Pink & Marigold |
| /weddings/nikhil-ritika | Nikhil & Ritika \| Hand in hand \| Enamored Tales | A garden portrait opens Nikhil and Ritika’s engagement. Their hands meet again under the flowers for the ring exchange and later over the cake. | Nikhil & Ritika |
| /weddings/neha-kautuk | Neha & Kautuk \| The path through the trees \| Enamored Tales | Neha and Kautuk walk close together on a winding path. The camera moves in until only their clasped hands remain in the frame. | Neha & Kautuk |
| /weddings/after-dark | After Dark \| A pocket of light \| Enamored Tales | A narrow beam catches the bride’s face and the edge of her orange sari. In the monochrome portraits, it traces the couple’s profiles and the rows of empty seats. | After Dark |
| /weddings/pranali-vivek-engagement | Pranali & Vivek \| A turn on the dance floor \| Enamored Tales | Still frames from the engagement reel follow Pranali and Vivek from the shade of the trees to the party, where the lights catch the silver in her gown. | Pranali & Vivek |
| /weddings/shreeraj | Shreeraj \| Green silk and gold \| Enamored Tales | The folds of a green sari fill the frame. A stack of bangles, a gold border and two hands resting together draw the eye between portraits. | Shreeraj |
| /weddings/sp-wedding | S & P \| Under the arch \| Enamored Tales | The groom stands alone beneath an arch of leaves. In the next portrait the couple share the doorway, surrounded by the same curves and bands of colour. | S & P |
| /weddings/gateway | By the Gateway \| A lotus by the harbour \| Enamored Tales | The Gateway of India rises through the haze behind the couple. A single lotus and a small bouquet bring colour to their cream outfits. | By the Gateway |
| /weddings/sampada | Sampada \| The flower swing \| Enamored Tales | Sampada sits with her partner on a swing edged in flowers. In the closer portraits, their hands meet over the soft green folds of her sari. | Sampada |
| /weddings/maternity | In Waiting \| In the studio \| Enamored Tales | A sweep of red lace gives way to a long black train. The final portrait strips the scene back to a pale dress, a seat and a soft white background. | In Waiting |
| /weddings/golden-baby-shower | A Shower in Gold \| Beneath the flowers \| Enamored Tales | Pink and white flowers surround the parents-to-be. Away from the decorated stage, a few candles light a quieter portrait of the two together. | A Shower in Gold |
| /weddings/by-the-sea | By the Sea \| From the hills to the shore \| Enamored Tales | In the hills, the two lean in until their foreheads touch. At the water’s edge they run across the wet sand, then light sparklers as the last daylight disappears. | By the Sea |

## Implementation files

| Change | File |
| --- | --- |
| Updated | next.config.ts |
| Added | public/videos/hero-portrait.mp4 |
| Updated | src/app/about/page.tsx |
| Updated | src/app/contact/page.tsx |
| Updated | src/app/editorial.css |
| Added | src/app/engagement-photography/page.tsx |
| Updated | src/app/films/page.tsx |
| Updated | src/app/globals.css |
| Updated | src/app/inquire/page.tsx |
| Updated | src/app/layout.tsx |
| Updated | src/app/motion.css |
| Updated | src/app/page.tsx |
| Updated | src/app/portfolio/page.tsx |
| Added | src/app/pre-wedding-photography/page.tsx |
| Updated | src/app/privacy/page.tsx |
| Added | src/app/robots.ts |
| Added | src/app/sitemap.ts |
| Updated | src/app/stories/page.tsx |
| Updated | src/app/terms/page.tsx |
| Updated | src/app/weddings/[slug]/page.tsx |
| Updated | src/app/weddings/page.tsx |
| Updated | src/components/ContactInquiryForm.tsx |
| Updated | src/components/FilmPlayer.tsx |
| Updated | src/components/Footer.tsx |
| Updated | src/components/HeroVideo.tsx |
| Updated | src/components/Navbar.tsx |
| Updated | src/components/PortfolioGallery.tsx |
| Updated | src/components/ProjectGrid.tsx |
| Updated | src/components/StudioPortrait.tsx |
| Added | src/components/WhatsAppForm.tsx |
| Updated | src/data/portfolio.ts |
| Added | src/data/seo.tsx |
| Added | tests/seo.test.mjs |

## Verification and release checklist

- [x] Original homepage H1 and hero interaction preserved in source. Mumbai positioning and compact calls to action added.
- [ ] All five secondary targets. Four have dedicated pages. Commercial photography is deferred for lack of a verified project.
- [x] Updated Google profile link, Mumbai service area, concise service definitions, internal links and contact questions.
- [x] Unique server-rendered titles and descriptions, one H1, canonical and social metadata, sitemap, robots, redirect and JSON-LD checks for all published routes.
- [x] All 1,091 album image headers matched recorded dimensions. All 1,100 distinct media paths found during the crawl existed on disk. The eight active MP4 sources returned HTTP 206 with a valid MP4 header for range requests.
- [ ] Individual editorial descriptions for every album frame. No unverified scene descriptions were generated.
- [x] Chrome layout checks at 360, 768 and 1440 pixels across all 29 pages, with no horizontal page overflow in the final crawl. At 390 pixels, exercised the menu and Escape, gallery filters, story navigation, lightbox and arrow navigation, hero playback, film playback and both enquiry drafts. No real enquiry was sent.
- [x] Production build, Next.js TypeScript check, ESLint and two Node integration tests. No existing unit-test script was present. The new tests use the built-in Node test runner.
- [ ] Confirm end-to-end enquiry delivery with a real phone and verify all external contact channels. No live booking was made.
- [ ] Verify real-user Core Web Vitals on production, including INP. Review actual phones, Safari, cache behaviour and image transformation usage after release.
- [ ] Production release and indexing. The review branch does not change production main. Check the preview, then merge only with authorization. Confirm the canonical host, production robots and social previews, and validate public URLs with Google’s testing tools. Submit the sitemap and inspect key pages in Search Console. Business Profile ownership is needed to check the listing details and website link.
- [ ] If the studio adopts a permanent branded domain, change the shared origin and matching test expectation, redirect the previous hostname, and update Search Console, the sitemap and Google Business Profile. No new domain has been assumed.

### Reproduce the automated checks

Run `npm run lint` and `npm run build`, then `npm run start`. With the site listening on localhost port 3000, run `node --test tests/seo.test.mjs`. Set `SITE_URL` for a different local port. The tests expect production indexability. Use a non-preview build for this check.
