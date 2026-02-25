# ASPYRA Racing — Static Site Packet (No Build)

This is a **pure static** HTML/CSS/JS template designed for the simplest deployment:
**GitHub → Cloudflare Pages**.

## Files
- `index.html` — Home
- `team.html` — Team
- `sponsors.html` — Sponsors
- `media.html` — Gallery placeholder
- `contact.html` — Contact
- `/assets/styles.css` — Theme + layout
- `/assets/site.js` — Footer year + nav active
- `/assets/logo.svg` `/assets/favicon.svg` — placeholders

## Quick start (local)
Double-click `index.html` to preview.

## Deploy (Cloudflare Pages)
1. Create a GitHub repo, commit all files.
2. Cloudflare → Workers & Pages → Pages → Create project → Connect to GitHub.
3. Settings:
   - Framework preset: **None**
   - Build command: *(empty)*
   - Output directory: `/`
4. Deploy.

## Customize
- Change colors in `assets/styles.css` under `:root`.
- Replace `assets/logo.svg` with your real logo.
- Put sponsor deck under `assets/` and update link in `sponsors.html`.

