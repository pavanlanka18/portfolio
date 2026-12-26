# Pavan Lanka — Portfolio

> Every idea starts as a line on paper.

Personal portfolio of **Pavan Lanka**, Full-Stack Developer & Creative Technologist.

The site is designed as **"The Blueprint"**: a set of architectural working
drawings that draft themselves in as you scroll — line, then structure, then
fill, then label.

![Cover sheet — light (drafting vellum)](docs/cover-light.png)

| Dark mode — a literal blueprint | Mobile |
| --- | --- |
| ![Cover sheet — dark](docs/cover-dark.png) | ![Mobile cover sheet](docs/mobile-light.png) |

![Working drawings — projects](docs/work-dark.png)

## The sheets

| No. | Sheet | Content |
| --- | --- | --- |
| 01 | Cover Sheet | Name, role, intro and a drawing title block |
| 02 | Site Plan | About |
| 03 | Working Drawings | Three featured projects, then a compact archive |
| 04 | Specifications | Experience, written like a spec-book section |
| 05 | Structural Frame | Skills, drawn as columns on a shared beam |
| 06 | Foundations | Education |
| 07 | Sign-off | Contact and links |

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) · React 19 · TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [GSAP](https://gsap.com) + ScrollTrigger for the draft-in motion
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- Fonts: Schibsted Grotesk + IBM Plex Mono (via `next/font`)

No backend, database or CMS — every route is prerendered as static HTML.

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional. The live site URL (e.g. `https://example.dev`). Enables the canonical URL and absolute Open Graph image URLs. |

## Editing content

All content lives in one file: **[`src/data/content.ts`](src/data/content.ts)** —
identity, links, about, education, skills, experience and projects. Components
only handle presentation, so updating the site never means touching layout code.

Project facts are checked against each repository. If something is not known,
leave it out rather than adding placeholder copy.

**Resume:** add a PDF at `public/resume.pdf` and rebuild. The download buttons on
the cover and contact sheets appear on their own, and stay hidden without it.

**Project screenshots** live in `src/assets/projects/` (1440 × 900 captures). Each
featured project also has a `wire` list, the simplified layout that draws first.

## Project structure

```text
src/
├── app/
│   ├── layout.tsx            fonts, metadata, pre-paint motion gate
│   ├── page.tsx              sheet order
│   ├── globals.css           palette tokens, drafting grid, type styles
│   ├── icon.svg              favicon
│   └── opengraph-image.tsx   generated social preview image
├── components/
│   ├── drafting/             Sheet, SheetHeading, DimensionLine primitives
│   ├── motion/               DraftingMotion — the only animation code
│   ├── navigation/           corner nav, mobile sheet index
│   ├── hero/ about/ education/ skills/ projects/ experience/ contact/
│   └── ui/                   CAD-style crosshair (desktop only)
└── data/
    └── content.ts            all site content
```

## How the motion works

Sections are server components with no animation code of their own. They mark
elements with data attributes, and a single client component
(`DraftingMotion`) wires everything up:

| Marker | Role |
| --- | --- |
| `data-draft-group` | A unit that drafts in when scrolled into view |
| `.draft-line` / `data-rule` | SVG strokes / 1px CSS rules that draw in — the **line** |
| `data-reveal` | Blocks that resolve in — the **structure** and **fill** |
| `data-label` | Annotations that appear last — the **label** |
| `data-project` | A draft group whose wireframe gives way to the real screenshot |

Design decisions worth knowing:

- **Content first.** Without JavaScript, the fully drawn page renders as-is.
  Motion is opted into by a tiny inline script before first paint, with a
  timeout fallback if the app never boots.
- **Reduced motion.** With `prefers-reduced-motion`, smooth scrolling, draft-in
  animations and the crosshair are all disabled — the static drawing remains.
- **Mobile.** Groups resolve in a single fade (project sheets keep their drawing
  sequence) and the grid is lighter.
- **Keyboard.** Reveals use opacity (never `visibility`), so every link stays
  focusable; focusing inside a not-yet-revealed group resolves it instantly.
- **Crisp lines.** Rules that stretch with the layout are CSS, not SVG, so they
  stay exactly 1px at every width.

## Deployment

Built for [Vercel](https://vercel.com): import the repository, set
`NEXT_PUBLIC_SITE_URL` once the domain is connected, and deploy. No other
configuration is needed.

## Contact

- GitHub — [github.com/pavanlanka18](https://github.com/pavanlanka18)
- LinkedIn — [linkedin.com/in/pavanlanka18](https://linkedin.com/in/pavanlanka18)
- Email — [pavanlanka13@gmail.com](mailto:pavanlanka13@gmail.com)
