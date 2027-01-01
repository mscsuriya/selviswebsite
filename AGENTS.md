# Selvi's Catering Website (`selviscatering.in`)

## Repository & Deployment (Cloudflare Workers Static Assets)
- This directory is its own standalone git repo: `https://github.com/mscsuriya/selviswebsite` (`main`). Commit and push changes here, not to the parent `mscsuriya/misc` repo.
- Cloudflare Connect-to-Git deploys this site via `npm run build` + `npx wrangler deploy` using `wrangler.jsonc`.
- **Do NOT add `public/_redirects`** with `/* /index.html 200` — Workers Static Assets rejects it as an infinite loop (`[code: 100324]`). Keep SPA fallback configured in `wrangler.jsonc` (`"assets": { "directory": "./dist", "not_found_handling": "single-page-application" }`).
- Keep `.node-version` set to `22` (Vite 7 requires Node `20.19+` or `22.12+`).
- If a custom root domain (`selviscatering.in`) returns `HTTP 525` after switching nameservers from a registrar (e.g., Hostinger), delete any imported root `@` `A`/`AAAA` parking records in Cloudflare DNS before attaching the Worker Custom Domain.

## Brand Facts & Copy Invariants
- Legal entity: **Selvi's Catering Private Limited** (`selviscatering.in`).
- Founded in **2017** (never use `1990` or "three decades" from the legacy brochure). Keep leadership experience wording separate only if referring to prior personal industry exposure.
- Never include `Sri Kamadhenu`, `SKC`, or `srikamadhenu` anywhere in source files, metadata, or assets.
- Use **official letterhead details** from `Selvis_Catering_Letterhead_Final.pdf`:
  - Registered Office: `30/1, Ayyankaliammankovil Street, O. Siruvayal Road, Kalanivasal, Karaikudi, Sivaganga – 630002`
  - GSTIN/UIN: `33AAYCS9651A1Z0`
  - Phone / WhatsApp: `+91 97908 53377`
  - Website: `selviscatering.in`
  - Email: `info@selviscatering.in` (updated from legacy letterhead `selviscatering2017@gmail.com`)
- Use **`Contact`** for primary CTA buttons instead of `"Get a Quote"`.

## Styling
- This standalone site uses its own Noshly-inspired semantic CSS tokens in `src/index.css` (`Quicksand` headings, `Open Sans` body, warm cream `#F7F5F2`, white `#FFFFFF`, terracotta `#AA3F0C`) instead of the parent workspace's BoardUI component kit.
