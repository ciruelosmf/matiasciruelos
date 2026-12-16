# Project Architecture & Context: matiasciruelos

Snapshot of the repository at commit `9ab71b9` (branch `master`).
Audience: a developer or AI coding agent who will extend this project. Read this before changing code.

## 1. What the project is

A personal portfolio website for Matías Ciruelos Federico, a developer. It is currently a
single-page site that shows:

- who he is and how to contact him (email, LinkedIn, GitHub),
- a hardcoded list of three external projects,
- a hardcoded list of skills.

The owner intends to grow it into a hub for small applications and interactive tools
("apps with logic"), while keeping the portfolio as the entry point. The architecture should
therefore stay simple, static-first, and modular enough to add routes and client-side apps
without a rewrite.

Repository: `https://github.com/ciruelosmf/matiasciruelos`

## 2. Tech stack

| Concern | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js `15.3.2` | App Router (`src/app`), not Pages Router |
| UI | React `19` | Server Components by default |
| Language | TypeScript `5`, `strict: true` | Path alias `@/*` maps to `./src/*` |
| Styling | Tailwind CSS `4` | Via `@tailwindcss/postcss`; CSS-first config, no `tailwind.config.*` |
| Icons | `react-icons` `5.5` | Installed; imports exist but no icon is currently rendered |
| Fonts | `next/font/google` | Geist + Geist Mono (layout), Public Sans (page) |
| Package manager | npm | `package-lock.json` lockfile v3 |
| Node | Local toolchain v24.18.0 | Next 15 requires Node 18.18+ |

Not present: ESLint config, Prettier, tests, CI, database, authentication, CMS, analytics,
state-management library, component library, API routes, middleware, environment variables.

## 3. Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run build      # production build (main quality gate)
npm run start      # serve the production build
npm run lint       # declared, but no ESLint dependency/config is installed
```

Build output goes to `.next/` (gitignored). Do not edit `.next/`, `node_modules/`, or
`package-lock.json` by hand.

## 4. Repository layout (current)

```text
matiasciruelos/
  src/app/
    layout.tsx        Root layout: <html lang="en">, metadata, Geist font variables, global CSS
    page.tsx          The entire homepage: identity card, projects, skills
    globals.css       Tailwind import, theme variables, dark-mode variables, body font
    favicon.ico       Site icon (App Router file convention)
  public/
    google53a9405bf5ba15a8.html   Google Search Console verification
    file.svg, globe.svg, next.svg, vercel.svg, window.svg
                      Default create-next-app assets, currently unused
  next.config.ts      Empty Next config (no custom options)
  postcss.config.mjs  Registers @tailwindcss/postcss
  tsconfig.json       Strict TS, bundler resolution, @/* alias
  package.json        Scripts and dependencies
  README.md           Default create-next-app README, not project-specific
```

There is exactly one route: `/`. No route groups, dynamic segments, nested layouts,
loading/error/not-found files, or API handlers exist yet.

## 5. Rendering architecture

- `src/app/layout.tsx` is the only root layout. It exports global `metadata`
  (title "Matías Ciruelos Federico", description "Matías's website, Web Developer"),
  loads Geist and Geist Mono as CSS variables, and renders `{children}` inside `<body>`.
- `src/app/page.tsx` is a **Server Component** (no `"use client"`). It contains all content,
  data, and markup for the homepage.
- All data is hardcoded at module scope (`projectsData`, the skills list). There is no
  fetching, database, CMS, or runtime data source.
- Because the page uses no dynamic APIs, Next.js prerenders `/` as static HTML at build
  time. Interactivity on the page is limited to CSS hover transitions and links.
- `output: "export"` is **not** configured. The app is statically rendered but still expects
  a Next.js-capable host (`next start` or Vercel). It is not a folder of plain HTML files.
  Pure static hosting (GitHub Pages, S3, etc.) would require adding `output: "export"` and
  configuring image optimization for the static target.
- `next/font/google` downloads fonts at build time, so builds need network access.
- README recommends Vercel, but no `vercel.json`, Dockerfile, or CI workflow is committed,
  so the actual production host cannot be verified from the repository.

## 6. Homepage composition (`src/app/page.tsx`)

The page is one client-visible screen with two cards inside a centered flex container:

- Outer wrapper: `min-h-screen bg-slate-200`, `flex-col` on mobile, `md:flex-row`; centered
  with gaps and responsive padding.
- Left card ("identity"): `bg-purple-50`, full width on mobile, `md:w-1/3`, `lg:w-1/4`.
  Contains the name as `<h1>`, the role "Developer", and a contact list:
  - email `matiasciruelos@protonmail.com` via `mailto:`,
  - LinkedIn profile,
  - GitHub profile.
- Right card ("work"): `bg-emerald-50`, `md:w-2/3`, `lg:w-1/2`, vertically scrollable.
  Contains:
  - "My Projects" built by mapping over `projectsData`;
  - "Skills" as a two-column grid of hardcoded `<p>` elements.

The `Project` interface is declared locally in `page.tsx`:

```ts
interface Project {
  id: string;
  name: string;
  description: string;
  href: string; // external URL today; internal paths are also handled
}
```

Current project entries:

| id | name | URL |
| --- | --- | --- |
| `genfoo` | AI Chatbot Platform | `https://www.genfoo.com` |
| `rocketcatcher69` | 3D Game with JavaScript | `https://rocketcatcher69.vercel.app` |
| `directory` | AI Generators Directory | `https://www.aiimageandvideogenerators.xyz` |

Project rendering detects external links with `href.startsWith("http")` and adds
`target="_blank"` plus `rel="noopener noreferrer"` for those. Every project links out to an
external site; no project has an internal detail page.

Fonts: the layout loads Geist/Geist Mono as variables, but the page loads `Public_Sans`
(weight 400) and applies `publicFont.className` to the page wrapper. As a result, page
content renders in Public Sans, while the Geist variables are effectively unused.

## 7. Styling and design system

- Tailwind v4 is imported with `@import "tailwindcss";` in `globals.css`.
- `@theme inline` maps `--color-background`, `--color-foreground`, `--font-sans`, and
  `--font-mono` to CSS variables.
- A `prefers-color-scheme: dark` block changes `--background`/`--foreground`, but the page
  uses fixed light palette classes (`bg-slate-200`, `bg-purple-50`, `bg-emerald-50`,
  `text-slate-*`). Dark mode therefore has essentially no visual effect today.
- `body` sets `font-family: Arial, Helvetica, sans-serif`, which competes with the scoped
  Public Sans and the Geist theme variables. This is an inconsistency, not a design decision.
- Visual identity: soft light background, purple identity card, emerald projects/skills card,
  rounded corners (`rounded-xl`), strong shadows (`shadow-2xl`), responsive at `md` and `lg`.
- There are no shared components, no design tokens beyond the few CSS variables, and no
  documented color scale. Repeated class strings are the current convention.

## 8. Assets, SEO, and metadata

- `src/app/favicon.ico` is picked up automatically by the App Router.
- `public/google53a9405bf5ba15a8.html` is a Google Search Console verification file.
- The default SVG assets from create-next-app are unused and can be removed safely.
- Metadata is basic and global. There is no per-route metadata, Open Graph, Twitter card,
  canonical URL, sitemap, `robots.txt`, or structured data.
- `lang="en"` matches the English page copy.

## 9. Known gaps and technical debt

These are observations, not blockers. Fix them opportunistically, not as a drive-by rewrite.

1. `page.tsx` is monolithic: data, layout, and presentation all live in one file.
2. `FaLinkedin`, `FaGithub`, and `FaEnvelope` are imported but never rendered. The contact
   list is text-only despite the comment mentioning icons.
3. `next/link` is used for `mailto:` and external URLs. This works, but plain `<a>` is more
   idiomatic for non-navigation protocols and third-party links.
4. The Skills grid contains three empty `<p>` placeholders to fill out rows.
5. Font handling is inconsistent (Arial body, Public Sans page, unused Geist variables).
6. Dark-mode variables exist but the UI is hardcoded light.
7. No reusable UI components; adding a second page will duplicate card and section markup.
8. No error, loading, or not-found boundaries; no custom 404.
9. No tests or linting setup.
10. The right card uses `overflow-y-auto` inside a `min-h-screen` layout, which can create a
    nested scroll area on some viewport sizes.
11. No contact form, CV download, project detail pages, or internal app routes yet.
12. External links and copy are hardcoded, so content updates require code changes.

## 10. Recommended extension architecture

The goal is to add apps and logic without turning the homepage into a framework. Suggested
target layout (create folders only as needed):

```text
src/
  app/
    layout.tsx
    page.tsx                     # portfolio landing page
    globals.css
    not-found.tsx                # custom 404
    apps/
      page.tsx                   # optional apps index/gallery
      [slug]/
        page.tsx                 # individual app shell
        loading.tsx              # optional
        error.tsx                # optional (client component)
    api/
      <feature>/route.ts         # only if a feature needs a server endpoint
  components/
    layout/                      # header, footer, page shell
    sections/                    # hero, projects, skills, contact
    ui/                          # card, button, badge, section-heading
    apps/<slug>/                 # app-specific UI, kept isolated
  data/
    site.ts                      # name, role, contact links, nav
    projects.ts                  # portfolio project entries
    apps.ts                      # metadata for each app
  lib/
    metadata.ts                  # shared metadata helper
    utils.ts
  types/
    index.ts                     # shared types (Project, AppMeta, ...)
```

### Adding a portfolio project

1. Move `projectsData` to `src/data/projects.ts` and export a typed array.
2. Import it in the page/section that renders projects.
3. If the project gets an internal page, add `src/app/projects/[slug]/page.tsx` and use an
   internal `href`; otherwise keep the external URL and `target="_blank"`.

### Adding an app with logic

Decide the execution model first:

- **Client-only app** (calculator, converter, visual toy, game): create a route under
  `src/app/apps/<slug>/page.tsx` as a Server Component shell, then put the interactive part
  in a separate `"use client"` component under `src/components/apps/<slug>/`. This preserves
  static rendering and works on any Next host.
- **Server-backed app** (secret API keys, database, uploads): add route handlers under
  `src/app/api/<feature>/route.ts` or Server Actions. This requires a server/runtime host
  (Vercel or similar), not a static export. Keep secrets in `.env.local` (gitignored);
  never expose them through `NEXT_PUBLIC_*`.
- **Heavy 3D or media app** (Three.js, charts): dynamically import the client component with
  `next/dynamic` and `ssr: false` to keep the initial bundle small.

Next.js 15 specifics to remember:

- `params` and `searchParams` are Promises in page props; `await` them.
- `fetch` is not cached by default; opt in with `cache: "force-cache"` or `revalidate`.
- Route handlers and Server Actions run only on a server runtime.

### Adding a page: checklist

1. Use a lowercase, kebab-case folder under `src/app`.
2. Default to a Server Component. Add `"use client"` only to the smallest interactive leaf.
3. Export `metadata` (or `generateMetadata`) for the route.
4. Reuse sections/components instead of copying markup.
5. Add the route to navigation and to `src/data` where relevant.
6. Run `npm run build` and open the route at desktop and mobile widths.
7. Add `loading.tsx` / `error.tsx` only when the route actually fetches or can fail.

### State and data rules

- Prefer local `useState`/`useReducer` for small tools.
- Use URL search params for shareable app state (filters, selections).
- Do not add Redux/Zustand/React Query preemptively; there is no server data layer yet.
- Keep content data (projects, apps, links) in `src/data`, separate from JSX.
- If a database or auth is genuinely needed, treat it as an explicit architecture decision
  and update this document.

### Styling rules

- Extend the theme in `globals.css` with `@theme` instead of scattering new arbitrary values.
- Preserve the existing identity: light slate canvas, purple identity card, emerald work card.
- Keep responsive behavior mobile-first; current breakpoints are `md` and `lg`.
- Use `next/image` for raster images and provide `alt` text.
- Ensure keyboard focus is visible; the current hover-only styling has no custom focus state.

## 11. Conventions and guardrails for an AI coding agent

- Read `package.json` and this file before adding dependencies. Prefer platform features over
  new packages; justify every new dependency.
- Stay on the App Router. Do not introduce `src/pages/` or migrate to the Pages Router.
- Keep TypeScript strict. Avoid `any`; define shared types in `src/types` when they cross files.
- Default to Server Components. Add `"use client"` only to components that use state, effects,
  browser APIs, or event handlers.
- Use the `@/` import alias for cross-directory imports.
- Keep edits small and scoped. Do not reformat or refactor unrelated code.
- Preserve existing copy, contact URLs, and the visual identity unless explicitly asked.
- Use `<a>` for `mailto:` and external links; use `next/link` for internal routes.
- Place one route per folder; colocate route-specific components, but share reusable UI in
  `src/components`.
- Export metadata per route; do not duplicate the global metadata.
- Never commit secrets or `.env*` files. Never put private keys in client components.
- Do not switch to `output: "export"` without confirming the hosting target; it changes how
  server features and fonts/images behave.
- Do not edit `node_modules/`, `.next/`, or `package-lock.json` manually.
- Before finishing: `npm run build` must pass, and `/` must still render correctly at mobile
  and desktop widths.

## 12. Quick verification checklist

```bash
npm install
npm run build
npm run dev
```

Then confirm:

- `/` shows both cards, contact links, all projects, and all skills.
- Layout stacks on narrow screens and sits side by side at `md` and above.
- External project links open in a new tab with `rel="noopener noreferrer"`.
- Email, LinkedIn, and GitHub links resolve.
- Any new route has metadata and appears in navigation if intended.
- No console errors and no hydration warnings.
