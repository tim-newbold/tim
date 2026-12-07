# Tim Newbold – Portfolio Website

Personal portfolio for [tim-newbold.com](https://www.tim-newbold.com), rebuilt with Astro (it was originally a Flask app).

**Stack:** Astro · Tailwind CSS v4 · TypeScript · a WebGL gradient-mesh hero (no 3D library, ~6 KB)

## Editing content

Everything on the page comes from two files, so there's no HTML to touch for routine updates:

| What | Where |
| --- | --- |
| Name, intro, email, links, skills, work history | `src/data/site.ts` |
| Projects (image, tags, link) | `src/data/projects.ts` |
| Project images | `src/assets/images/` (resized and converted to WebP at build time) |
| Résumé PDF | `public/Resume - Tim Newbold.pdf` |

Project filter buttons are generated from the tags you use. Leave a project's `href` out to show "Coming soon".

## Running locally

Needs Node 22.23.4 or newer. The `.nvmrc` pins it per folder, so `nvm use` or `fnm use` here won't affect other projects.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the built site
```

## Hero visual

`src/scripts/gradient-mesh.ts` renders an animated gradient mesh (domain-warped simplex noise blending five colours) into any `<canvas data-mesh>`. It follows the cursor, swaps palettes with the light/dark toggle, pauses when off screen or in a background tab, draws a single still frame for `prefers-reduced-motion`, and falls back to a CSS gradient without WebGL. Palette colours live at the top of that file.

## Deploying

The build output is plain static files in `dist/`, so any static host works. Cloudflare Pages, Vercel and Netlify all detect Astro automatically: connect the repo, keep the defaults (`npm run build`, output `dist`), then point `tim-newbold.com` at it.

## Structure

```
src/
  components/   Header, Hero, Skills, Work, Projects, Contact
  data/         site.ts, projects.ts  ← content
  layouts/      Base.astro (meta, theme bootstrap)
  pages/        index.astro
  scripts/      gradient-mesh.ts
  styles/       global.css (palette + theme tokens)
public/         favicon, résumé
```
