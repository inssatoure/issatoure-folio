# Issa Toure Portfolio — Sanity Studio

This folder contains the Sanity Studio v3 configuration for the issatoure.com portfolio.

## First-time setup

### 1. Create a Sanity project (if you haven't already)

```bash
npx sanity init --project issatoure-portfolio
```

Follow the prompts. When asked for a dataset name use `production`.
Copy the **Project ID** shown at the end.

### 2. Install dependencies

```bash
cd studio
npm install
```

### 3. Set your Project ID

Edit `studio/sanity.config.ts` and replace `REPLACE_WITH_PROJECT_ID` with the
actual project ID from step 1.

Also add it to the root `.env.local` (copy `.env.local.example` first):

```bash
cd ..
cp .env.local.example .env.local
# edit .env.local and set NEXT_PUBLIC_SANITY_PROJECT_ID=<your-id>
```

### 4. Install Sanity client in the main Next.js project

```bash
# from the project root
npm install @sanity/client @sanity/image-url next-sanity
```

### 5. Start the standalone studio

```bash
cd studio
npm run dev
# Studio opens at http://localhost:3333
```

### 6. (Optional) Embedded studio via Next.js

The studio is also embedded at `/studio` inside the Next.js app.
Start the dev server from the project root:

```bash
npm run dev
# Visit http://localhost:3000/studio
```

## Deploying the studio

```bash
cd studio
npm run deploy
# Studio is published at https://<project-name>.sanity.studio
```

## Schema overview

| Schema | Purpose |
|---|---|
| `siteSettings` | Single document — title, description, social links, typed strings, GA ID |
| `project` | Portfolio projects (ordered list) |
| `skill` | Skills grouped by category: frontend / userInterface / other |
| `timelineItem` | Career timeline nodes (checkpoint / converge / diverge) |

## Connecting Sanity data to the frontend

Helper functions are in `/lib/sanity.ts`:

- `getSiteSettings()` — fetch the single settings document
- `getProjects()` — fetch all projects ordered by `order` field
- `getSkills()` — fetch all skills ordered by `order` field
- `getTimeline()` — fetch all timeline items ordered by `order` field

The original `constants.ts` remains intact as a fallback — no existing
functionality is broken.
