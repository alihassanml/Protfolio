# Ali Hassan AI Engineer

Personal site for Ali Hassan (`alihassanml`), AI Engineer in Lahore, Pakistan.
Next.js 16 App Router, React 19, TypeScript and Tailwind CSS v4. No animation libraries: the live demos are plain canvas.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Routes

Every page exists in English, Spanish, Arabic and German. English keeps the
original unprefixed URLs; the others are prefixed.

```
/            /es   /ar   /de             Hero, Phynxa, capabilities, selected work
/projects    /es/projects ...            Phynxa, then the filterable project catalogue
/services    /es/services ...            What is on offer and how an engagement runs
/about       /es/about ...               Biography, principles and stack
/contact     /es/contact ...             Contact form and profile links
/sitemap.xml                             sitemap index → /sitemaps/{en,es,ar,de}.xml
```

`/en/...` redirects (308) to the unprefixed URL so each page has one address.

## Languages

- **Routing** (`proxy.ts`): pages live under `app/[lang]`. The Proxy rewrites
  unprefixed URLs to `/en` internally. Language is never guessed from
  `Accept-Language`, so crawlers and visitors always get the URL they asked for.
- **Preference**: picking a language in the switcher stores it in the
  `NEXT_LOCALE` cookie; later unprefixed visits redirect (307) to that language.
  Picking English resets it.
- **Copy** lives in `lib/i18n/dictionaries/{en,es,ar,de}.ts`. `en.ts` defines
  the shape; the others are typed against it, so a missing string is a type
  error. Project titles and descriptions are per-language overrides keyed by
  slug; `lib/projects.ts` holds the English originals and the facts (links,
  stars, years). Contact form values sent to the inbox stay in English, plus a
  `language` field.
- **Arabic** renders right to left (`<html dir="rtl">`). Layout uses logical
  utilities (`ms-`, `pe-`, `start-`, `end-`, `border-e`) and `rtl:` variants, so
  it mirrors automatically; arrows flip with `rtl:-scale-x-100`. Text is set in
  IBM Plex Sans Arabic, with no letter-spacing and taller line heights
  (`app/globals.css`). The canvas demos stay left to right: they show machine
  output.
- **SEO** (`lib/metadata.ts`): per-language title, description, canonical,
  `hreflang` alternates (plus `x-default`), Open Graph locale and alternates,
  share image alt text, localised keywords, and JSON-LD with `inLanguage`.

To add a language: add it to `lib/i18n/config.ts`, create its dictionary, and
register it in `lib/i18n/index.ts`.

## Structure

```
proxy.ts                locale routing (see Languages)
app/
  [lang]/layout.tsx     <html lang dir>, fonts, metadata, Person + WebSite JSON-LD
  [lang]/page.tsx       home: hero, Phynxa, live demos, selected work, record, process
  [lang]/{projects,services,about,contact}/page.tsx
  [lang]/not-found.tsx  localised 404 (noindex)
  sitemap.xml/ sitemaps/[file]/ robots.ts   SEO routes
  components/
    Hero.tsx            opening statement; its three capabilities light up in turn
    FeaturedProject.tsx Phynxa: product film (plays in view, pauses off screen) + facts
    CapabilityStory.tsx scroll story: sticky monitor showing the live demo per chapter
    demos/              VisionDemo, VoiceDemo, AgentDemo (canvas) + useCanvasLoop
    ProjectRows.tsx     the project index rows
    ProjectsExplorer.tsx category filter over the index
    LanguageSwitcher.tsx header menu and mobile list of languages
    PageIntro.tsx Closing.tsx
    SiteHeader.tsx SiteFooter.tsx FloatingContact.tsx ContactForm.tsx
lib/
  i18n/                 locale config, dictionaries, getDictionary, localised projects
  site.ts               profile, links, WhatsApp number, GitHub figures
  projects.ts           the project catalogue (English), home-page order, linkFor()
  metadata.ts           per-page, per-language metadata + hreflang
  sitemap.ts            sitemap index and per-language sitemaps
  schema.ts             shared JSON-LD pieces
public/
  opengraph-image.png twitter-image.png   share card (1200x630)
  video/phynxa-web.mp4  720p web encode of the product film (faststart)
  video/phynxa-poster.jpg its poster frame
```

## Design system

"Night line": the deep teal-green of the Phynxa film as the field
(`#0b1f1d`), cool white type, and one mint accent (`text-signal`, `#5fd4b0`)
used only for what is active or under the pointer. Tokens live in `app/globals.css`: `bg-ground`,
`bg-panel`, `border-rule`, `text-paper`, `text-paper-soft`, `text-paper-mute`.
Sections alternate dark and light: add `tone-light` to a full-width section and
it re-points those tokens to the light mint-white set, so everything inside
switches colour with no per-component styles.

Type is Archivo, using its width axis as the personality. Sizes come from one
scale in `app/globals.css`, and nothing is set below 16px:

| Utility | Use |
| --- | --- |
| `display` | page titles |
| `title` | section headings |
| `item` | list items, card-level headings |
| `lead` | standfirsts |
| body (default) | running text, 18px |
| `small` | secondary info, 16px, the minimum |
| `label` | form labels, term names |

Controls share one height (`--control-height`, 56px): `btn btn-solid` and
`btn btn-line` for buttons, `field` for inputs, `nav-link` for 44px-tall
navigation links. Use these instead of one-off sizes. IBM Plex Mono is used
only inside the canvas demos. The page container is `wrap`. Layout is an
editorial index of ruled rows rather than cards.

Motion lives in the hero and the three canvas demos only. Every canvas pauses
off screen and draws a single still frame under `prefers-reduced-motion`.

## Editing content

Projects, stats, profile links and the WhatsApp number are data, not markup.
Edit `lib/projects.ts` and `lib/site.ts`; the pages, the sitemap and the
JSON-LD follow.
