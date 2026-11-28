# personal-website

Personal website of Samvit Kundapur. It is a static [Astro](https://astro.build) site with no client-side JavaScript, deployed to GitHub Pages at https://samvit-k.github.io/personal-website/.

## Setup

Requires Node 22.23.4 or later (Node 24 recommended).

```bash
npm install
npm run dev       # http://localhost:4321/personal-website/ with live reload
npm run build     # outputs static HTML to dist/
npm run preview   # serves dist/ at http://localhost:4321/personal-website/
```

## Project layout

```
src/data/site.ts            name, email, profile links
src/data/resume.yaml        résumé: education, experience, activities, skills
src/content/projects/*.md   one file per project (list entry + detail page)
src/content/writing/*.md    blog posts (Writing stays hidden until one exists)
src/assets/                 images processed at build time (headshot, screenshots)
src/pages/                  routes: /, /projects/, /projects/<slug>/, /resume/, /writing/
src/layouts/Base.astro      <head> metadata, header, footer
src/styles/global.css       all styles, including dark mode and print
public/                     copied as-is: favicon, og.png, robots.txt, resume.pdf
```

Content is validated against the schemas in `src/content.config.ts`, so a missing or mistyped field fails the build with a clear error.

## Updating content

**Add a project.** Copy an existing file in `src/content/projects/` and edit its frontmatter and body. The filename becomes the URL (`foo.md` → `/projects/foo/`).
- `featured: true` shows it on the homepage, and `order` sets its position.
- `image` and `imageAlt` are optional. Put the image in `src/assets/projects/`.
- `resumeBullets` are what the project contributes to the résumé page's Projects section.

**Edit the résumé.** Change `src/data/resume.yaml`. Each top-level key is a section, ordered by `order`. Keep it in sync with the PDF.

**Replace the PDF.** Save it as `public/resume.pdf`. The "Download PDF" button appears only when this file exists. Make sure the public copy has no phone number.

**Headshot.** Add `src/assets/headshot.jpg` (or `.png`/`.webp`, square, at least 400px). It appears on the homepage automatically.

**Publish a post.** Add `src/content/writing/my-post.md`:

```md
---
title: My post
description: One-sentence summary.
date: 2026-12-01
---
Body in Markdown.
```

"Writing" then appears in the navigation. Set `draft: true` to keep a post unpublished.

**Contact links.** Edit `src/data/site.ts`.

## Deployment (GitHub Pages)

1. In the repository, go to Settings → Pages → Build and deployment and set Source to **GitHub Actions** (one-time setup).
2. Push to `main`. `.github/workflows/deploy.yml` builds and deploys the site to https://samvit-k.github.io/personal-website/.

The site lives under the `/personal-website` base path (`base` in `astro.config.mjs`). Write internal links with the `url()` helper from `src/data/site.ts`, e.g. `href={url('/projects/')}`, so they include the base. Markdown links inside project files must include the prefix themselves (`/personal-website/projects/...`).

To move the site to the root domain later: rename the repository to `samvit-k.github.io`, remove `base` from `astro.config.mjs`, and update the sitemap URL in `public/robots.txt`.

## Checks before publishing

- `npm run build` finishes without errors.
- Visit every page in `npm run preview`, in light and dark mode and at a narrow width.
- On `/resume/`, print preview should show your name as the heading, with no navigation and no entries split across pages.
