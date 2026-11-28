# Anil Gaddam — Portfolio

A lightweight, VS Code–themed portfolio built with **Astro + TypeScript**, Markdown/MDX content collections and vanilla CSS variables. Static output, ~no client JS frameworks.

Features: file-tree sidebar, editor tabs, status bar, dark/light theme (no flash, persisted), animated ASCII avatar, interactive terminal (`Ctrl+\``), blog with tags / RSS / reading time, sitemap.

> **Node:** Astro 7 needs Node ≥ 22.23 (see `.nvmrc`). Vercel uses a compatible version automatically.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check (astro check) + static build into dist/
npm run preview    # serve the production build
```

## Project structure

```
src/
  data/            ← ✏️ ALL placeholder content lives here
    site.ts          name, role, bio, skills, highlights, sidebar navigation
    experience.ts    work history (git-log view)
    education.ts     education (git-log view)
    certifications.ts
    achievements.ts  badges (unlocked / locked)
    projects.ts      project cards (featured: true → shown on home)
    social.ts        links (package.json view); empty url = hidden
    avatar.ts        ASCII avatar frames + animation timings
  content/blog/    ← ✏️ blog posts (.md / .mdx)
  content.config.ts  blog frontmatter schema (zod)
  components/      Sidebar, Terminal, StatusBar, section views
  layouts/Base.astro  shell: title bar, sidebar, tabs, terminal, status bar, theme script
  pages/           index + one page per section, blog/, rss.xml
  styles/global.css   design tokens (CSS variables) + all styles
public/            static files (favicon, put resume.pdf / photos here)
```

## Editing content

Open the file in `src/data/` for the section and edit the arrays/objects — the home page, section pages, and the terminal (`cat <section>`) all read from the same data. Everything marked `TODO` or `(placeholder)` should be replaced.

- **Résumé link:** drop `resume.pdf` into `public/` and set `url: '/resume.pdf'` for the `resume` entry in `social.ts`.
- **Add/remove a section file in the sidebar:** edit `nav` in `site.ts` (and add a page in `src/pages/`).
- **Colours / fonts:** change the variables at the top of `src/styles/global.css` (`:root` = light, `:root[data-theme='dark']` = dark).
- **ASCII avatar:** replace the strings in `src/data/avatar.ts` (`idle`, `blink`, `wink`). Keep all frames the same size. Animations are disabled when the visitor prefers reduced motion.
- **Terminal commands:** `src/components/Terminal.astro` (`commands` object). Try `help`, `whoami`, `ls`, `cat experience`, `open projects`, `blog`, `theme light`, `neofetch`, `clear`.

## Photo, résumé & ASCII avatar

- Photo shown in About: `public/anil.jpg` (original kept in `scripts/photo-original.jpg`). Change `profile.photo` in `site.ts`.
- Résumé: `public/resume.pdf` (linked from `profile.resume` / `social.ts`). Replace the file to update it.
- Regenerate the ASCII avatar from a photo (writes `src/data/avatar-frames.ts`, incl. blink & wink frames):

  ```bash
  node scripts/generate-ascii-avatar.mjs scripts/photo-original.jpg --crop 205,85,265,335 --cols 38
  ```

  `--crop x,y,w,h` selects the face region (original pixels) and `--eyes lx,ly,rx,ry,rw,rh` locates the eyes for the blink frames.

## Medium import

`node scripts/import-medium.mjs` pulls stories from the Medium RSS feed into `src/content/blog/` as entries with an `externalUrl` (Medium's feed only exposes a snippet; the post page links out to the full story). Existing files are skipped; run it again to pick up new stories. You can still add normal `.md` posts alongside them.

## Media page (YouTube + Instagram)

`/media` shows the latest 3 videos from the YouTube channel (click a thumbnail to load a privacy-friendly `youtube-nocookie` player) plus an Instagram link card. Edit handles/URLs in `src/data/media.ts`.

- Videos are fetched **at build time** from YouTube's public RSS feed (no API key) by `src/lib/youtube.ts`. On success it also refreshes `src/data/youtube-fallback.json`; if the fetch fails, the build uses that file, so it never breaks.
- Because the site is static, **videos refresh on each deploy**. To refresh automatically, create a Vercel Deploy Hook (Project → Settings → Git → Deploy Hooks) and add it as the GitHub secret `VERCEL_DEPLOY_HOOK_URL`; `.github/workflows/scheduled-rebuild.yml` then triggers a rebuild every 12 hours (edit the cron as you like). It's a no-op until the secret exists.
- Terminal: `youtube`, `instagram`, `open media`, `cat media`.

## Adding a blog post

1. Copy `src/content/blog/_template.md.txt` to `src/content/blog/my-post-slug.md` (or `.mdx`).
2. Fill in the frontmatter:

   ```yaml
   ---
   title: "Your post title"
   description: "Shown in lists, RSS and link previews."
   date: 2026-01-31
   tags: ["engineering"]   # keep to the small set below
   draft: false      # true = only visible in `npm run dev`
   # externalUrl: "https://…"   # optional: post lives elsewhere (shows a Medium ↗ badge)
   ---
   ```

   **Tag set (keep it small):** `ai`, `engineering`, `python`, `devops`, `security`, `healthcare`. Use 1–2 per post. To introduce a new broad tag, just use it in a post, and add matching keywords to `TAG_KEYWORDS`/`ALLOWED` in `scripts/import-medium.mjs` so Medium imports map to it too (the importer normalises Medium's tags into this set).

3. Write Markdown below it, then `git add . && git commit -m "post: my post" && git push`.

The post is auto-listed on `/blog`, the home page (latest 3), the sidebar, `/blog/tags/<tag>`, and `/rss.xml`; its page is `/blog/my-post-slug`. Reading time is computed automatically. Files starting with `_` are ignored. A bad/missing frontmatter field fails the build with a clear message.

## Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project → Import** the repo. The Astro preset is detected automatically (build `npm run build`, output `dist`) — no `vercel.json` needed.
3. (Recommended) Add env var `SITE_URL` = your final URL (`https://anilgaddam.me`) so RSS, sitemap and canonical links are correct.
4. Every push to `main` redeploys; other branches get preview URLs.

## Adding React/Svelte islands later

```bash
npx astro add react   # or svelte, solid, vue
```

Then use the component in a page with a client directive, e.g. `<Widget client:visible />`.
