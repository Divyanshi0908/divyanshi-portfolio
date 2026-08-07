# Divyanshi Sengar — Portfolio

Personal portfolio site. Vite + React 18 + TypeScript, CSS Modules, native CSS scroll-driven
animations. No CMS, no backend — all content lives in `src/data/*.ts`.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks + builds to dist/
npm run lint      # ESLint, zero warnings required
npm run preview   # serve the production build locally
```

## Editing content

Every piece of copy on the site — name, tagline, work history, projects, skills, education,
awards, contact links — comes from a typed data file in `src/data/`. Components never contain
hardcoded strings; to change what's on the page, edit the data, not the JSX.

| File | Controls |
|---|---|
| `src/data/profile.ts` | Name, role, contact info, hero copy, about paragraphs, stat strip |
| `src/data/experience.ts` | The two Kickdrum work cards (spec grids, tags) |
| `src/data/projects.ts` | Swasth-Care / BoardMeet cards and their links |
| `src/data/stack.ts` | Grouped skill pills |
| `src/data/education.ts` | Education timeline |
| `src/data/awards.ts` | Awards rows |
| `src/data/types.ts` | Shared interfaces — extend these before adding new fields |

Adding a new project, for example, means appending one object to the array in
`src/data/projects.ts` — no component changes required.

## Replacing the résumé

1. Drop your real résumé PDF at `public/resume.pdf` (keep it under 500KB — see below).
2. Export page 1 of that PDF as a PNG roughly 1000px wide and save it as
   `public/resume-preview.png`. This is the fallback image shown when a browser refuses to
   render an inline PDF (most mobile browsers) and is used directly below 900px viewport width.
3. Update `resumeUpdated` in `src/data/profile.ts` to the month/year you replaced it.

**Compressing a PDF that's too large:** `resume.pdf` should stay under 500KB for fast loads. If
yours is bigger (common with export from Word/Google Docs, which embeds full-resolution images),
run it through Ghostscript:

```bash
gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH \
  -sOutputFile=resume-compressed.pdf resume.pdf
```

or use a web tool like Smallpdf / ilovepdf if you'd rather not install anything.

## Deployment

### Vercel (primary)

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Framework preset: **Vite**. Build
   command `npm run build`, output directory `dist`. No environment variables needed.
3. Every push to `main` redeploys automatically; pull requests get their own preview URL.
4. `vercel.json` already sets `X-Content-Type-Options`, `Referrer-Policy`, and
   `X-Frame-Options` headers.

**Custom domain:** buy a `.dev` or `.in` domain, then in the Vercel project settings add it under
Domains and point its DNS at `cname.vercel-dns.com` (CNAME record). A real domain reads better on
a résumé than a `*.vercel.app` subdomain.

### Netlify (fallback)

Same repo. Build command `npm run build`, publish directory `dist`. The included
`public/_redirects` file (`/* /index.html 200`) handles client-side routing — not strictly needed
for this single-page site, but harmless to keep.

## TODO for the owner

These were intentionally left as placeholders rather than invented — fill them in before sharing
the link:

- **`src/data/projects.ts`** — replace `TODO_SWASTH_CARE_REPO`, `TODO_BOARDMEET_REPO`, and
  `TODO_BOARDMEET_DEMO` with the real GitHub/demo URLs. Any link still pointing at a `TODO_*`
  placeholder is automatically hidden by the Projects section, so nothing broken will render in
  the meantime.
- **`public/resume.pdf`** — add the real résumé (see "Replacing the résumé" above).
- **`public/resume-preview.png`** — PNG export of résumé page 1, ~1000px wide.
- **`public/og-image.png`** — 1200×630 social preview image: dark background, name in Fraunces,
  one line of role text. Used by the Open Graph / Twitter card tags in `index.html`.
- **`index.html`** — the canonical URL and `og:url` currently point at a placeholder
  (`https://divyanshi.dev/`); update both to your actual deployed URL once you have one.
- **Custom domain** — optional, see Deployment above.

## Design notes

- **Motion**: scroll-driven effects (`animation-timeline: view()` / `scroll(root block)`) are
  native CSS, not a JS animation library — they run on the compositor thread and ship zero
  kilobytes. Every scroll-driven rule is wrapped in `@supports (animation-timeline: view())` with
  elements visible-by-default outside that block, so an unsupported browser shows fully-rendered
  content instead of blank space. `prefers-reduced-motion: reduce` disables all animation and
  smooth scrolling globally (`src/styles/global.css`).
- **No Tailwind, no animation library** — CSS Modules scoped per component, one shared
  `tokens.css` for all design values.
- **One accent colour** (`--brass`) — every hover and emphasis state uses it; no gradients, no
  second accent.
