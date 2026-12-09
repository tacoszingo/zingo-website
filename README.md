# Zingo Tacos al Carbón: website + future customer portal

This folder is the full project. The public website works today. The customer portal is **prepared but switched off**.

## Folders

| Folder | What it is |
|---|---|
| `public/` | The website source. All words, links, hours and photos live in `public/content.js`. |
| `tools/build.py` | Prerenders the pages so Google and AI search can read them. Also writes `sitemap.xml`, `robots.txt` and `llms.txt`. |
| `functions/api/` | Future portal API (Cloudflare Pages Functions). Every endpoint is a stub that answers "not built yet". |
| `db/schema.sql` | Draft database tables for the portal (Cloudflare D1). |
| `wrangler.toml` | Cloudflare project settings for when the project moves to Git or Wrangler deploys. |

## Build the website

```
pip install playwright && python -m playwright install chromium
python tools/build.py public dist
```

Upload the contents of `dist/` (not the folder itself).

## How the portal is wired in already

- `public/content.js` → `portal.enabled` (false). Set it to `true` and a **My Account** link appears in the menu and the footer, in English and Spanish.
- `/account` and `/es/account` exist with a "coming soon" message. They are `noindex` and left out of the sitemap and `llms.txt`.
- `account.html` has an empty `<div id="portal-root">`. The portal UI mounts there, so it shares the header, footer, fonts and colors.
- `public/_headers` sets security headers and `no-store` caching for `/account` and `/api/*`.
- `robots.txt` blocks `/api/`.

## Important: deployment has to change before the portal goes live

Right now the site is deployed by **drag-and-drop upload** in the Cloudflare dashboard. Cloudflare does not run `functions/` from a dashboard upload, so the portal API will not work that way.

Choose one of these when the portal is built:

1. **Wrangler upload (keeps the same project):** `npx wrangler pages deploy dist`. Functions in `functions/` are included. Copy `functions/` next to `dist/` or set the build output so both are deployed.
2. **New Git-connected project:** put this folder in GitHub and connect a new Cloudflare Pages project. A drag-and-drop project cannot be switched to Git, so this means a new project. Point the custom domain at the new project.

## Portal: planned pieces (see the architecture plan doc)

- Sign in with a phone number and a one-time text code. No passwords.
- Data: Cloudflare D1 for customers, sign-in codes, sessions and catering requests.
- Orders: from Toast (read-only), if Toast API access is approved for the restaurant.
- Catering form posts to `/api/catering` instead of Formspree, so quotes show up in the customer's account.

## Secrets (never commit these)

Copy `.dev.vars.example` to `.dev.vars` for local testing. In production, set them in Cloudflare → project → Settings → Variables and Secrets.
