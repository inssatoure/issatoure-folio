# CLAUDE.md — issatoure.com

AI agent instructions for editing Issa Toure's portfolio website.
Built on ayush013/folio (MIT) · Next.js 12 · GSAP · Tailwind CSS · Sanity CMS

---

## Project overview

Personal portfolio for **Issa Toure** — AI & Digital Transformation Expert based in Dakar, Senegal.
Live at: https://www.issatoure.com

---

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 12 (Pages Router) |
| Styling | Tailwind CSS + custom SCSS (`styles/`) |
| Animations | GSAP 3 + ScrollTrigger |
| CMS | Sanity v3 (`studio/`) — projectId: `uc6vwtkn` |
| i18n | Next.js built-in i18n — locales: `en`, `fr` |
| Images | next/image — external domain: `cdn.sanity.io` |
| Deployment | Vercel (ISR, revalidate: 60 s) |

---

## Content management (Sanity Studio)

Run the Studio: `cd studio && npx sanity dev`
Studio URL: http://localhost:3333

### Schemas

| Schema | Purpose |
|--------|---------|
| `project` | Portfolio projects (name, description, url, gradient, tech, image, order) |
| `timelineItem` | Career milestones (title, subtitle, year, nodeType, alignment, slideImage, order) |
| `skill` | Skills list (category, name, svgName, order) |
| `siteSettings` | Global site settings |

### How content flows to the site

1. Add/edit content in Sanity Studio
2. `pages/index.tsx` uses `getStaticProps` with `revalidate: 60`
3. Within ~60 seconds the live site fetches updated data via ISR
4. **Fallback:** if Sanity returns no data, constants.ts values are used automatically

---

## Key files

```
constants.ts          — Static fallback data (projects, timeline, skills, metadata)
pages/index.tsx       — Main page + getStaticProps (Sanity + ISR)
lib/sanity.ts         — Sanity client + GROQ helpers (getProjects, getTimeline, getSkills)
studio/               — Sanity Studio (run separately on port 3333)
components/
  common/
    header.tsx        — Logo, hamburger menu, language switcher
    menu.tsx          — Full-screen nav with EN/FR labels
    lang-switcher.tsx — EN | FR locale toggle
    footer.tsx        — Footer with locale-aware text
  home/
    hero.tsx          — Name, typed strings, CTA (locale-aware)
    about.tsx         — Bio section (locale-aware)
    projects.tsx      — Horizontal scroll project tiles (accepts `projects` prop)
    timeline.tsx      — Animated SVG career timeline (accepts `timeline` prop)
    skills.tsx        — Skills grid
    collaboration.tsx — Sliding marquee text
styles/
  globals.scss        — Global styles + GSAP animation classes
public/
  projects/           — Project images (name matches project in constants/Sanity)
  skills/             — SVG skill icons (used by skills.tsx)
  timeline/           — Timeline slide images
```

---

## Locale / i18n

- **English** is default (`/`)
- **French** at `/fr`
- Switch by changing `locale` in the Next.js router — no `next-intl` or `i18next` required
- Each component that has translated text has a local `const TEXT_FR = { ... }` or similar pattern
- Add new translated strings directly inside the component file

---

## Adding / editing content

### Add a project (via Sanity — recommended)
1. Open Studio → Projects → Create
2. Fill: name, description, url, gradient (two hex colors), tech array, image
3. Set `order` for display sequence
4. Site updates within ~60 s

### Add a project (via constants.ts — instant)
Add an entry to `PROJECTS` array in `constants.ts`.
Place corresponding image at `/public/projects/<name>.jpg`.

### Edit career timeline
Use Sanity `timelineItem` schema or edit `TIMELINE` in `constants.ts`.
NodeTypes: `CHECKPOINT | DIVERGE | CONVERGE`
Alignment: `LEFT | RIGHT`

### Edit about/hero text
Edit the locale strings directly inside:
- `components/home/hero.tsx` → `HERO_TEXT`
- `components/home/about.tsx` → `ABOUT_TEXT`

---

## Dev commands

```bash
npm run dev          # Start Next.js (port 3000)
cd studio && npx sanity dev   # Start Studio (port 3333)
```

---

## Environment variables

```
NEXT_PUBLIC_SANITY_PROJECT_ID=uc6vwtkn
NEXT_PUBLIC_SANITY_DATASET=production
```

Both are in `.env.local` (not committed to git).

---

## Constraints

- Do **not** use `getServerSideProps` — use ISR (`getStaticProps` + `revalidate`)
- Do **not** break GSAP animation hooks in `projects.tsx` or `timeline.tsx`
- Do **not** add new npm packages without checking if the functionality already exists
- All user-facing strings must have both `en` and `fr` versions
- Image domains must be added to `next.config.js` `images.domains` before use
- SVG skill icons must exist in `/public/skills/` before referencing them
