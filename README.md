# Back To LA — GTA V Roleplay Server Website

A Next.js 14 (App Router) site for a GTA V / FiveM roleplay server: animated hero with live
server status, searchable rules & lore, a multi-step allowlist application that posts to a
private Discord webhook, a Tebex Headless-powered store, and a community hub with a custom
map and live Discord chat.

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — dark neon theme
- **Framer Motion** — hero + form transitions
- **React Hook Form + Zod** — allowlist application validation
- **React Leaflet** — custom Los Angeles map
- **Tebex Headless API** — in-site store checkout
- **WidgetBot** — embedded Discord chat

## 1. Install

```bash
npm install
```

## 2. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env.local
```

| Variable | What it's for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your live domain, used for metadata & sitemap |
| `NEXT_PUBLIC_FIVEM_SERVER_CODE` | Your `cfx.re/join/XXXXXX` code, powers the live player-count widget |
| `DISCORD_ALLOWLIST_WEBHOOK_URL` | **Secret.** Private Discord webhook that receives allowlist applications — never exposed to the browser |
| `NEXT_PUBLIC_TEBEX_WEBSTORE_ID` | Your Tebex Headless API webstore identifier (Creator Panel → Store → Headless API) |
| `NEXT_PUBLIC_WIDGETBOT_SERVER_ID` / `NEXT_PUBLIC_WIDGETBOT_CHANNEL_ID` | Discord server/channel IDs for the City Announcements embed on `/community` |

Until these are set, the site still builds and runs — the status widget shows "offline," the
store shows a setup notice, and the application form will return a friendly error until the
webhook is configured.

## 3. Swap in real media

Placeholder images are already in `public/images/` so the site looks right immediately. Replace
them with your own when ready:

- `public/images/hero-poster.jpg` — fallback frame for the homepage hero video
- `public/videos/hero-loop.mp4` — add your own looping background clip here (not included)
- `public/images/city-map.jpg` — your extracted/custom Los Angeles map image, sized to line up
  with the marker coordinates in `lib/map-data.ts`
- `public/images/og-cover.jpg` — the image Discord/Twitter show when the link is shared

## 4. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 5. Deploy

This is a standard Next.js app — the easiest path is [Vercel](https://vercel.com/new):

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Add the environment variables from step 2 in the Vercel project settings.
4. Deploy.

It also runs anywhere that supports Node.js (`npm run build && npm start`).

## Project structure

```
app/
  page.tsx              Homepage (hero + feature grid + CTA)
  rules/page.tsx         Searchable rules & lore accordion
  apply/page.tsx          Multi-step allowlist application
  store/page.tsx          Tebex-powered store
  community/page.tsx      Custom map + Discord chat embed
  actions/submitApplication.ts   Server action → Discord webhook
components/               UI building blocks
lib/                       Data + API helpers (rules, map markers, Tebex)
```

## Notes

- The Discord webhook URL is only ever read server-side inside the Server Action — it's safe
  to keep it secret in your deployment's environment variables.
- The Tebex webstore identifier is public by design (it's used in Tebex's own checkout URLs),
  so it's fine as a `NEXT_PUBLIC_` variable.
- The map uses Leaflet's `CRS.Simple` mode with a flat image overlay rather than street tiles,
  so any custom map image works — update the marker `x`/`y` coordinates in `lib/map-data.ts`
  to match your image.
