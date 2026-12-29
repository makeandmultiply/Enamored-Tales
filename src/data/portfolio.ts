import frameSizes from "./frame-sizes.json";

export interface WeddingFilm {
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
  slug: string;
  couple: string;
  tag: Exclude<GalleryCategory, "All">;
  title: string;
  excerpt: string;
  frames: [keyof typeof frameSizes, string][];
  coverPosition?: string;
  film?: string;
}

const projects: Project[] = [
  {
    slug: "kalyani-akshay",
    coverPosition: "50% 23%",
    couple: "Kalyani & Akshay",
    tag: "Engagements",
    title: "A ring among the flowers",
    excerpt: "Kalyani and Akshay begin under the trees, in coral and white. At the celebration, Kalyani wears emerald green. Against a wall of white flowers, Akshay takes her hand and gets down on one knee.",
    frames: [
      ["kalyani-akshay-1", "Kalyani and Akshay in warm light against white flowers"],
      ["kalyani-akshay-2", "Black-and-white portrait of the couple laughing under a tree"],
      ["kalyani-akshay-3", "Kalyani in coral walking beside Akshay on a shaded path"],
      ["kalyani-akshay-4", "Two rings beneath a gold Just Engaged sign"],
      ["kalyani-akshay-5", "Kalyani in an emerald sari and layered gold necklaces"],
      ["kalyani-akshay-6", "Akshay on one knee in front of Kalyani"],
      ["kalyani-akshay-7", "The couple smiling at each other as they show their rings"],
      ["kalyani-akshay-8", "Kalyani and Akshay cutting a cake together"],
    ],
  },
  {
    slug: "civil-wedding",
    coverPosition: "50% 62%",
    couple: "A Civil Wedding",
    tag: "Weddings",
    title: "Beneath the banyan",
    excerpt: "The bride’s red sari stands out against the whitewashed trunk of a banyan. From the shade of the tree, the couple make their way up the steps. Later, with garlands around their necks, they turn towards each other and smile.",
    frames: [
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
    slug: "saurabh-pradnya", couple: "Saurabh & Pradnya", tag: "Engagements", film: "sp",
    title: "A change of colour",
    excerpt: "The deep teal of Pradnya’s sari almost disappears into the leaves. Inside, the pair trade those cool greens for bright red silk and a curtain of lights.",
    frames: [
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
      ["4-0", "Newlyweds in pink garlands leaning together"],
      ["4-2", "Bride in yellow silk and a pink shawl"],
      ["4-1", "Groom adjusting his sleeve beneath a pink turban"],
      ["4-3", "Groom reaching out to a dog by the water"],
    ],
  },
  {
    slug: "nikhil-ritika", couple: "Nikhil & Ritika", tag: "Engagements", film: "nikhil-ritika",
    title: "Hand in hand",
    excerpt: "A garden portrait opens Nikhil and Ritika’s engagement. Their hands meet again under the flowers for the ring exchange and later over the cake.",
    frames: [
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
    slug: "neha-kautuk", couple: "Neha & Kautuk", tag: "Engagements",
    title: "The path through the trees",
    excerpt: "Neha and Kautuk walk close together on a winding path. The camera moves in until only their clasped hands remain in the frame.",
    frames: [
      ["8-0", "Neha and Kautuk walking beneath the trees"],
      ["8-2", "The couple touching foreheads in blue and cream"],
      ["8-1", "Neha and Kautuk laughing near the flowering branches"],
      ["8-3", "Clasped hands in black and white"],
    ],
  },
  {
    slug: "after-dark", couple: "After Dark", tag: "Weddings",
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
    slug: "pranali-vivek-engagement", couple: "Pranali & Vivek", tag: "Engagements", film: "vp",
    title: "A turn on the dance floor",
    excerpt: "Still frames from the engagement reel follow Pranali and Vivek from the shade of the trees to the party, where the lights catch the silver in her gown.",
    frames: [
      ["1-3", "Pranali and Vivek against strings of lights"],
      ["1-0", "Walking outdoors in pink and orange"],
      ["1-1", "A sunlit close-up of the couple"],
      ["1-2", "Cutting the engagement cake together"],
    ],
  },
  {
    slug: "shreeraj", couple: "Shreeraj", tag: "Portraits",
    title: "Green silk and gold",
    excerpt: "The folds of a green sari fill the frame. A stack of bangles, a gold border and two hands resting together draw the eye between portraits.",
    frames: [
      ["3-0", "Couple laughing in green and white"],
      ["3-2", "Full-length portrait against a pale wall"],
      ["3-1", "Bangles and clasped hands against green silk"],
      ["3-3", "A close portrait with foreheads touching"],
    ],
  },
  {
    slug: "sp-wedding", couple: "S & P", tag: "Weddings",
    title: "Under the arch",
    excerpt: "The groom stands alone beneath an arch of leaves. In the next portrait the couple share the doorway, surrounded by the same curves and bands of colour.",
    frames: [
      ["9-2", "Couple embracing beneath a painted arch"],
      ["9-0", "Bride in a gold sari beside pink drapery"],
      ["9-1", "Groom standing under an archway"],
      ["9-3", "Wide portrait against a blue backdrop"],
    ],
  },
  {
    slug: "gateway", couple: "By the Gateway", tag: "Portraits",
    title: "A lotus by the harbour",
    excerpt: "The Gateway of India rises through the haze behind the couple. A single lotus and a small bouquet bring colour to their cream outfits.",
    frames: [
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
      ["10-2", "Sampada and her partner in matching green"],
      ["10-1", "The couple seated on a flower swing"],
      ["10-0", "Sampada holding a small plate beside the decorations"],
      ["10-3", "Hands resting on Sampada’s bump"],
    ],
  },
  {
    slug: "maternity", couple: "In Waiting", tag: "Maternity",
    title: "In the studio",
    excerpt: "A sweep of red lace gives way to a long black train. The final portrait strips the scene back to a pale dress, a seat and a soft white background.",
    frames: [
      ["11-1", "Expectant mother spreading red lace sleeves"],
      ["11-2", "Black gown with a flowing train"],
      ["11-0", "Maternity portrait in red against burgundy curtains"],
      ["11-3", "Seated studio portrait in pale blush"],
    ],
  },
  {
    slug: "golden-baby-shower", couple: "A Shower in Gold", tag: "Baby showers",
    title: "Beneath the flowers",
    excerpt: "Pink and white flowers surround the parents-to-be. Away from the decorated stage, a few candles light a quieter portrait of the two together.",
    frames: [
      ["12-2", "Parents-to-be smiling together in gold and white"],
      ["12-0", "Couple beside candlelight and blue drapery"],
      ["12-1", "Parents seated beneath pink and white flowers"],
      ["12-3", "Expectant mother looking down at her golden sari"],
    ],
  },
];

const imagePath = (id: string) => `/projects/${id}.webp`;

export const WEDDING_STORIES = projects.map(({ frames, ...project }, index) => ({
  ...project,
  indexLabel: String(index + 1).padStart(2, "0"),
  coverImage: imagePath(frames[0][0]),
  coverAlt: frames[0][1],
  secondaryImage: imagePath(frames[1][0]),
  secondaryAlt: frames[1][1],
  galleryIds: frames.map(([id]) => id),
}));

export const GALLERY_PHOTOS = projects.flatMap((project) =>
  project.frames.map(([id, alt]) => ({
    id, alt, width: frameSizes[id][0], height: frameSizes[id][1],
    src: imagePath(id), title: alt, category: project.tag,
    couple: project.couple, slug: project.slug, storyNote: project.excerpt,
    wide: ["0-0", "6-1", "4-3", "9-3"].includes(id),
  }))
);
export type GalleryPhoto = (typeof GALLERY_PHOTOS)[number];


export const WEDDING_FILMS: WeddingFilm[] = [
  {
    title: "Pranali & Vivek",
    category: "Pre-wedding",
    duration: "00:55",
    poster: "/projects/0-0.webp",
    src: "/videos/pre.mp4",
  },
  {
    title: "Saurabh & Pradnya",
    category: "Engagement highlights",
    duration: "02:09",
    poster: "/projects/2-2.webp",
    src: "/videos/sp.mp4",
  },
  {
    title: "Pranali & Vivek",
    category: "Engagement reel",
    duration: "00:42",
    poster: "/projects/1-3.webp",
    src: "/videos/vp.mp4",
  },
  {
    title: "Nikhil & Ritika",
    category: "Engagement",
    duration: "04:13",
    poster: "/images/nikhil-ritika.jpg",
    src: "/videos/nikhil-ritika.mp4",
  },
  {
    title: "By the Sea",
    category: "Couple film",
    duration: "01:37",
    poster: "/images/coast.jpg",
    src: "/videos/coast.mp4",
  },
];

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
