# GOGO Camping – frontend (Next.js)

The GOGO Camping website on Next.js (App Router) with Tailwind CSS. Design, content and
URLs are the same as the original static site (still in this repo's git history).

## Run

```bash
npm install
npm run dev      # development: http://localhost:3000
npm run build    # production build
npm run start    # serve the production build on http://localhost:3000
```

## How it is built

| Folder | What is in it |
| --- | --- |
| `app/(group)/…/page.js` | One route per page. Holds the page's SEO `metadata` (title, description, robots). |
| `app/(group)/layout.js` | `<html>`/`<body>` for a group of pages (each group keeps its original body classes). |
| `content/*.html` | Each page's markup, rendered on the server (search engines see the full page). |
| `styles/pages/*.css` | Each page's own CSS, then Tailwind. Compiled at build time (no Tailwind CDN). |
| `tailwind/*.config.js` | Tailwind themes: `home` (gogo colours, fonts), `brand` (rental + CMS), `site` (other pages). |
| `public/` | Images (`assests/`) and the page scripts (`rental/app.js`, `events/events-data.js`, …), at their original paths. |
| `components/` | `LegacyPage` renders a content file; `LegacyHeadSync` keeps the title/viewport the page scripts set. |

### URLs

All original URLs work unchanged: `/`, `/blogs/`, `/blogs/jawadhu-hills.html`, `/book/`,
`/events/event.html?e=<slug>`, `/rental/`, `/rental/cms/`, `/rental/cms/calendar.html`, …
`…/index.html` URLs redirect to their folder (`/rental/index.html` → `/rental/`).

### Editing

- Text or layout of a page: edit its file in `content/` (Tailwind classes work as before).
- Title / description for Google: edit `metadata` in the page's `page.js`.
- Page behaviour: edit the scripts in `public/` or the `<script>` blocks in `content/`.
- New Tailwind colours or fonts: the matching file in `tailwind/`.

Pages are built at build time, so run `npm run build` again after editing for `npm run start`.
