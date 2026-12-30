import frameSizes from "./frame-sizes.json";

export interface WeddingFilm {
  slug: string;
  count: number;
  title: string;
  category: string;
  duration: string;
  poster: string;
  src: string;
}

export interface CareerRole {
  num: string;
  title: string;
  summary: string;
  details: string;
}

export const STUDIO_CONTACT = {
  brand: "Enamored Tales",
  subBrand: "Photo & Films",
  monogram: "ET.",
  tagline: "CAPTURING YOUR MOST CHERISHED MOMENTS",
  email: "enamoredtales@gmail.com",
  phoneRaw: "+919137641230",
  phoneDisplay: "+91 91376 41230",
  whatsappUrl: "https://wa.me/919137641230",
  instagramHandle: "@enamored_tales_",
  instagramUrl:
    "https://www.instagram.com/enamored_tales_?evlk=YjkyMnQxNzc4YnRy&utm_source=qr",
  mapsUrl: "https://maps.app.goo.gl/fpeXqfYqdXTESDbA7?g_st=ic",
};

export const GALLERY_CATEGORIES = [
  "All", "Weddings", "Engagements", "Pre-wedding", "Portraits", "Maternity", "Baby showers",
] as const;
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

interface Project {
  slug: keyof typeof frameSizes;
  couple: string;
  tag: Exclude<GalleryCategory, "All">;
  title: string;
  excerpt: string;
  // Lead portrait, companion portrait, then additional captions.
  frames: [string, string][];
  film?: string;
  heroFocus?: number;
}

const projects: Project[] = [
  {
    slug: "akshata-mandar-engagement", heroFocus: 21,
    couple: "Akshata & Mandar",
    tag: "Engagements",
    title: "A ring between two smiles",
    excerpt: "On a tree-lined path, Akshata wears a bright pink sari edged in green. Later, beneath a canopy of flowers, Mandar takes her hand. For one photograph they hold their rings up between them.",
    frames: [
      ["akshata-mandar-engagement-09", "Akshata and Mandar smiling with their rings in the foreground"],
      ["akshata-mandar-engagement-01", "Akshata and Mandar walking together under the trees"],
      ["akshata-mandar-engagement-43", "Mandar down on one knee at the ring ceremony"],
    ],
  },
  {
    slug: "ujwala-madhur", heroFocus: 27,
    couple: "Ujwala & Madhur",
    tag: "Weddings",
    title: "Red silk in the garden",
    excerpt: "Ujwala’s red blouse and Madhur’s red turban stand out against the dark garden. After the garlands and the wedding rituals, the two return for portraits in blush and black.",
    frames: [
      ["ujwala-madhur-20", "Ujwala and Madhur together against the dark leaves and hanging lights"],
      ["ujwala-madhur-03", "Ujwala lit from the side in red and gold"],
      ["ujwala-madhur-38", "The couple standing beneath a canopy of pale flowers"],
    ],
  },
  {
    slug: "akshata-mandar-wedding", heroFocus: 22,
    couple: "Akshata & Mandar",
    tag: "Weddings",
    title: "Wedding and reception",
    excerpt: "Pink silk and a cream wedding turban give way to teal and midnight blue. At the reception, Akshata and Mandar take a seat together under a curtain of golden lights.",
    frames: [
      ["akshata-mandar-wedding-01", "Akshata and Mandar seated together beneath golden lights"],
      ["akshata-mandar-wedding-37", "The newlyweds touching foreheads in pink and cream"],
      ["akshata-mandar-wedding-02", "A quiet moment on the reception sofa"],
    ],
  },
  {
    slug: "kalyani-akshay", heroFocus: 12,
    couple: "Kalyani & Akshay",
    tag: "Engagements",
    title: "A ring among the flowers",
    excerpt: "Kalyani and Akshay begin under the trees, in coral and white. At the celebration, Kalyani wears emerald green. Against a wall of white flowers, Akshay takes her hand and gets down on one knee.",
    frames: [
      ["16_19", "Kalyani and Akshay laughing beneath the trees in emerald and white"],
      ["kalyani-akshay-3", "Kalyani in coral walking beside Akshay on a shaded path"],
      ["kalyani-akshay-1", "Kalyani and Akshay in warm light against white flowers"],
      ["kalyani-akshay-2", "Black-and-white portrait of the couple laughing under a tree"],
      ["kalyani-akshay-4", "Two rings beneath a gold Just Engaged sign"],
      ["kalyani-akshay-5", "Kalyani in an emerald sari and layered gold necklaces"],
      ["kalyani-akshay-6", "Akshay on one knee in front of Kalyani"],
      ["kalyani-akshay-7", "The couple smiling at each other as they show their rings"],
      ["kalyani-akshay-8", "Kalyani and Akshay cutting a cake together"],
    ],
  },
  {
    slug: "civil-wedding", heroFocus: 10,
    couple: "A Civil Wedding",
    tag: "Weddings",
    title: "Beneath the banyan",
    excerpt: "The bride’s red sari stands out against the whitewashed trunk of a banyan. From the shade of the tree, the couple make their way up the steps. Later, with garlands around their necks, they turn towards each other and smile.",
    frames: [
      ["17_15", "The bride laughing with the groom beneath the trees"],
      ["civil-wedding-1", "The couple sitting beneath the hanging roots of a banyan tree"],
      ["civil-wedding-2", "The bride in a red sari smiling up at the groom"],
      ["civil-wedding-3", "The bride looking over her shoulder in black and white"],
      ["civil-wedding-4", "A close view of the couple’s hands and the bride’s bangles"],
      ["civil-wedding-5", "The couple climbing the steps hand in hand"],
      ["civil-wedding-6", "The groom placing a flower garland around the bride’s neck"],
      ["civil-wedding-7", "Newlyweds wearing red and white garlands"],
      ["civil-wedding-8", "The groom leading the bride in a twirl outside the building"],
    ],
  },
  {
    slug: "pranali-vivek-pre-wedding", couple: "Pranali & Vivek", tag: "Pre-wedding", film: "pre",
    title: "Along the water",
    excerpt: "Pranali and Vivek sit by the steps, their reflections rippling just below them. By nightfall they’re running across the sand with sparklers in hand.",
    frames: [
      ["0_43", "Pranali leaning against Vivek in teal and rose"],
      ["0_117", "The couple spinning on the beach"],
      ["0-0", "Pranali and Vivek sitting beside the water"],
      ["14-1", "The couple framed by a sunlit passage"],
      ["0-2", "A pause together on a station platform"],
      ["14-3", "Black and white portrait under the platform roof"],
      ["0-3", "Vivek standing behind Pranali by the steps"],
      ["14-2", "Pranali looking up at Vivek"],
      ["0-1", "The couple walking along the shore"],
      ["14-0", "Sparklers on the beach after dusk"],
    ],
  },
  {
    slug: "saurabh-pradnya", heroFocus: 10, couple: "Saurabh & Pradnya", tag: "Engagements", film: "sp",
    title: "A change of colour",
    excerpt: "The deep teal of Pradnya’s sari almost disappears into the leaves. Inside, the pair trade those cool greens for bright red silk and a curtain of lights.",
    frames: [
      ["2_31", "Sunlight between Saurabh and Pradnya as they touch foreheads"],
      ["2_69", "Pradnya in red silk in front of the lights"],
      ["2-2", "Saurabh and Pradnya touching foreheads beneath the leaves"],
      ["2-0", "The couple posing under strings of lights"],
      ["2-3", "A portrait surrounded by banana leaves"],
      ["2-1", "Pradnya closing her eyes beside Saurabh"],
    ],
  },
  {
    slug: "pink-and-marigold", couple: "Pink & Marigold", tag: "Weddings",
    title: "Before the ceremony",
    excerpt: "A pink turban and a matching sari border tie these portraits together. A dog by the water gives the groom a reason to break his pose.",
    frames: [
      ["4_23", "The couple touching foreheads in a pink turban and sari"],
      ["4_36", "The bride smiling behind her hennaed hand"],
      ["4-0", "Newlyweds in pink garlands leaning together"],
      ["4-2", "Bride in yellow silk and a pink shawl"],
      ["4-1", "Groom adjusting his sleeve beneath a pink turban"],
      ["4-3", "Groom reaching out to a dog by the water"],
    ],
  },
  {
    slug: "nikhil-ritika", heroFocus: 10, couple: "Nikhil & Ritika", tag: "Engagements", film: "nikhil-ritika",
    title: "Hand in hand",
    excerpt: "A garden portrait opens Nikhil and Ritika’s engagement. Their hands meet again under the flowers for the ring exchange and later over the cake.",
    frames: [
      ["7_7", "Nikhil and Ritika smiling cheek to cheek in the garden"],
      ["7_25", "Ritika in green framed by strands of lights"],
      ["6-1", "Nikhil and Ritika holding hands against a green wall"],
      ["7-3", "Ritika smiling against golden lights"],
      ["7-1", "Nikhil posing in white in the garden"],
      ["6-0", "A close portrait of Nikhil and Ritika in pink and white"],
      ["7-2", "Nikhil beneath the garden foliage"],
      ["6-3", "A ring exchange under pink flowers"],
      ["7-0", "The couple dressed in white and pale blue"],
      ["6-2", "Nikhil and Ritika cutting their cake"],
    ],
  },
  {
    slug: "neha-kautuk", heroFocus: 10, couple: "Neha & Kautuk", tag: "Engagements",
    title: "The path through the trees",
    excerpt: "Neha and Kautuk walk close together on a winding path. The camera moves in until only their clasped hands remain in the frame.",
    frames: [
      ["8-2", "The couple touching foreheads in blue and cream"],
      ["8-0", "Neha and Kautuk walking beneath the trees"],
      ["8-1", "Neha and Kautuk laughing near the flowering branches"],
      ["8-3", "Clasped hands in black and white"],
    ],
  },
  {
    slug: "after-dark", heroFocus: 25, couple: "After Dark", tag: "Weddings",
    title: "A pocket of light",
    excerpt: "A narrow beam catches the bride’s face and the edge of her orange sari. In the monochrome portraits, it traces the couple’s profiles and the rows of empty seats.",
    frames: [
      ["5-0", "The couple smiling in profile in black and white"],
      ["5-3", "A pool of light on the bride’s orange sari"],
      ["5-1", "Bride and groom standing together in the dark"],
      ["5-2", "The bride beside rows of empty chairs"],
    ],
  },
  {
    slug: "pranali-vivek-engagement", heroFocus: 37, couple: "Pranali & Vivek", tag: "Engagements", film: "vp",
    title: "A turn on the dance floor",
    excerpt: "Still frames from the engagement reel follow Pranali and Vivek from the shade of the trees to the party, where the lights catch the silver in her gown.",
    frames: [
      ["1-3", "Pranali and Vivek against strings of lights"],
      ["1-1", "A sunlit close-up of the couple"],
      ["1-0", "Walking outdoors in pink and orange"],
      ["1-2", "Cutting the engagement cake together"],
    ],
  },
  {
    slug: "shreeraj", heroFocus: 35, couple: "Shreeraj", tag: "Portraits",
    title: "Green silk and gold",
    excerpt: "The folds of a green sari fill the frame. A stack of bangles, a gold border and two hands resting together draw the eye between portraits.",
    frames: [
      ["3-0", "Couple laughing in green and white"],
      ["3-1", "Bangles and clasped hands against green silk"],
      ["3-2", "Full-length portrait against a pale wall"],
      ["3-3", "A close portrait with foreheads touching"],
    ],
  },
  {
    slug: "sp-wedding", heroFocus: 67, couple: "S & P", tag: "Weddings",
    title: "Under the arch",
    excerpt: "The groom stands alone beneath an arch of leaves. In the next portrait the couple share the doorway, surrounded by the same curves and bands of colour.",
    frames: [
      ["9_54", "The couple framed by the pink arches and green leaves"],
      ["9_50", "The bride peeking from behind a leaf"],
      ["9-2", "Couple embracing beneath a painted arch"],
      ["9-0", "Bride in a gold sari beside pink drapery"],
      ["9-1", "Groom standing under an archway"],
      ["9-3", "Wide portrait against a blue backdrop"],
    ],
  },
  {
    slug: "gateway", heroFocus: 68, couple: "By the Gateway", tag: "Portraits",
    title: "A lotus by the harbour",
    excerpt: "The Gateway of India rises through the haze behind the couple. A single lotus and a small bouquet bring colour to their cream outfits.",
    frames: [
      ["13_21", "The couple beside the harbour with the Gateway behind them"],
      ["13_46", "Portrait with a pink lotus"],
      ["13-3", "Couple walking beside the Gateway of India"],
      ["13-0", "A pink lotus held against a cream sari"],
      ["13-1", "Couple seated on the steps with a bouquet"],
      ["13-2", "A harbour portrait with the Gateway in the distance"],
    ],
  },
  {
    slug: "sampada", couple: "Sampada", tag: "Baby showers",
    title: "The flower swing",
    excerpt: "Sampada sits with her partner on a swing edged in flowers. In the closer portraits, their hands meet over the soft green folds of her sari.",
    frames: [
      ["10_8", "Sampada smiling as her partner embraces her"],
      ["10-1", "The couple seated on a flower swing"],
      ["10-2", "Sampada and her partner in matching green"],
      ["10-0", "Sampada holding a small plate beside the decorations"],
      ["10-3", "Hands resting on Sampada’s bump"],
    ],
  },
  {
    slug: "maternity", heroFocus: 14, couple: "In Waiting", tag: "Maternity",
    title: "In the studio",
    excerpt: "A sweep of red lace gives way to a long black train. The final portrait strips the scene back to a pale dress, a seat and a soft white background.",
    frames: [
      ["11-1", "Expectant mother spreading red lace sleeves"],
      ["11_5", "The parents-to-be against burgundy curtains"],
      ["11-2", "Black gown with a flowing train"],
      ["11-0", "Maternity portrait in red against burgundy curtains"],
      ["11-3", "Seated studio portrait in pale blush"],
    ],
  },
  {
    slug: "golden-baby-shower", heroFocus: 11, couple: "A Shower in Gold", tag: "Baby showers",
    title: "Beneath the flowers",
    excerpt: "Pink and white flowers surround the parents-to-be. Away from the decorated stage, a few candles light a quieter portrait of the two together.",
    frames: [
      ["12_53", "The parents-to-be embracing in gold and white"],
      ["12-0", "Couple beside candlelight and blue drapery"],
      ["12-2", "Parents-to-be smiling together in gold and white"],
      ["12-1", "Parents seated beneath pink and white flowers"],
      ["12-3", "Expectant mother looking down at her golden sari"],
    ],
  },
  {
    slug: "by-the-sea", heroFocus: 50, couple: "By the Sea", tag: "Portraits", film: "coast",
    title: "From the hills to the shore",
    excerpt: "In the hills, the two lean in until their foreheads touch. At the water’s edge they run across the wet sand, then light sparklers as the last daylight disappears.",
    frames: [
      ["coast-2", "The couple embracing with a sunflower by the sea"],
      ["coast-0", "The couple touching foreheads in the hills"],
      ["coast-1", "Running across the sand together"],
      ["coast-3", "A twirl by the water"],
      ["coast-4", "Sparklers on the beach"],
      ["coast-5", "Portrait in red against the rocks"],
    ],
  },
];

const imagePath = (id: string) => `/projects/${id}.webp`;

export const WEDDING_STORIES = projects.map(({ frames, ...project }, index) => {
  const album = frameSizes[project.slug];
  for (const [id] of frames) {
    if (!Object.hasOwn(album, id)) throw new Error(`Missing ${id} in ${project.slug}`);
  }
  return {
    ...project,
    indexLabel: String(index + 1).padStart(2, "0"),
    coverPosition: ["7_7", "8-2", "4_23", "12_53", "0_43", "10_8", "16_19"].includes(frames[0][0]) ? "50% 5%" : "50% 50%",
    heroPosition: "50% " + (project.heroFocus ?? 20) + "%",
    coverImage: imagePath(frames[0][0]),
    coverAlt: frames[0][1],
    secondaryImage: imagePath(frames[1][0]),
    secondaryAlt: frames[1][1],
    count: Object.keys(album).length,
  };
});

export function getAlbum(slug: keyof typeof frameSizes) {
  const project = projects.find(item => item.slug === slug)!;
  const captions = new Map(project.frames);
  return Object.entries(frameSizes[slug]).map(([id, [width, height]], i) => ({
    src: imagePath(id), width, height,
    alt: captions.get(id) ?? `${project.couple} · ${project.title}, photograph ${i + 1}`,
  }));
}

const films = [
  { id: "pre", still: "0-0", category: "Pre-wedding", duration: "00:55" },
  { id: "sp", still: "2_5", category: "Engagement highlights", duration: "02:09" },
  { id: "vp", still: "1-3", category: "Engagement reel", duration: "00:42" },
  { id: "nikhil-ritika", still: "6-1", category: "Engagement", duration: "04:13" },
  { id: "coast", still: "coast-0", category: "Couple film", duration: "01:37" },
];

export const WEDDING_FILMS: WeddingFilm[] = films.map(({ id, still, ...details }) => {
  const story = WEDDING_STORIES.find(item => item.film === id);
  if (!story || !Object.hasOwn(frameSizes[story.slug], still)) throw new Error(`Missing project for film ${id}`);
  return {
    ...details, slug: story.slug, count: story.count,
    title: story.couple, poster: imagePath(still), src: `/videos/${id}.mp4`,
  };
});

export const ABOUT_PILLARS = [
  {
    role: "The Art of Motion",
    title: "Cinematic Storytelling",
    description:
      "Moving images shaped around authentic sound—quiet whispers, laughter during Haldi, temple bells, and unscripted speeches that bring you right back into the room.",
    image: "/projects/6-3.webp",
  },
  {
    role: "The Human Connection",
    title: "Presence Over Posing",
    description:
      "We take time to know your families, read the rhythm of each ceremony, and blend seamlessly among your guests so every portrait feels effortless and honest.",
    image: "/projects/4-2.webp",
  },
  {
    role: "The Eye for Detail",
    title: "Heirloom Craft",
    description:
      "From hand-woven textiles and heirloom jewelry to subtle shifts in golden-hour light, every frame is composed and color-graded to age like a timeless family print.",
    image: "/projects/5-3.webp",
  },
];

export const CAREERS_ROLES: CareerRole[] = [
  {
    num: "01",
    title: "Photographers",
    summary:
      "Candid, documentary-minded photographers who can read a room and anticipate emotion before it unfolds.",
    details:
      "Comfortable working across multi-day Indian weddings with natural light and minimal direction.",
  },
  {
    num: "02",
    title: "Cinematographers",
    summary:
      "Filmmakers who move quietly with the day and frame emotion, light, and ambient motion with restraint.",
    details:
      "Strong eye for handheld intimacy, clean audio capture, and visual continuity.",
  },
  {
    num: "03",
    title: "Film Editors",
    summary:
      "Storytellers who craft narrative wedding films built on pacing, sound design, and genuine feeling rather than templates.",
    details:
      "Experience editing teasers and feature-length documentary wedding films.",
  },
  {
    num: "04",
    title: "Photo Editors & Colorists",
    summary:
      "Thoughtful curators with an affinity for warm skin tones, film-inspired contrast, and cohesive gallery sequencing.",
    details:
      "Attention to consistency across 1,000+ frame wedding archives.",
  },
];

export const SCRIPT_SIGNATURES = [
  "Enamored Tales",
  "एनामर्ड टेल्स",
  "एनॅमर्ड टेल्स",
  "ਐਨਾਮਰਡ ਟੇਲਜ਼",
  "એનામર્ડ ટેલ્સ",
  "এনামর্ড টেলস",
  "ಎನಾಮರ್ಡ್ ಟೇಲ್ಸ್",
  "انامورڈ ٹیلز",
];
