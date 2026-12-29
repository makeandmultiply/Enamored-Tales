# Enamored Tales — Photo & Films

Wedding photography and cinema studio website for **Enamored Tales**, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Brand & Design System

- **Palette**: Deep textured moss green (`#1e2918` / `#141c10`), warm handmade paper (`#f1ebd8`), antique champagne gold (`#dfc798`), and subtle blush lotus accents (`#d4938b`).
- **Typography**: `Cormorant Garamond` (editorial display serif), `DM Sans` (body copy), and `Courier Prime` (monospaced labels and index numerals).
- **Logos**: Custom `ET.` monogram (`public/images/logo-et.png`) and `Enamored Tales — Photo & Films` wordmark (`public/images/logo-wordmark.png`).

## Pages

- `/` — muted cinematic hero loop, studio introduction & photo wall, featured stories showcase, dark moss films section, studio team intro, and multilingual closing CTA.
- `/weddings` — Featured wedding stories index with alternating dual-frame layouts.
- `/weddings/[slug]` — Individual couple story essays, curated spreads, and chapter notes.
- `/films` — Wedding film showcase with full-length films in a native video player.
- `/portfolio` — Filterable photography archive (`All`, `Weddings`, `Haldi & Mehendi`, `Engagements`, `Portraits`) with fullscreen lightbox.
- `/about` — Studio story, three craft pillars, vision, and brand ethos.
- `/contact` — Direct studio contact details, availability notes, and inquiry form.
- `/careers` — Open creative roles and portfolio submission guide.
- `/privacy` & `/terms` — Legal policies.

## Development

Install Git LFS before cloning. Run `git lfs pull` after cloning to fetch the full engagement film.

```bash
git lfs pull
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run `npm run lint` and `npm run build` before pushing changes.
