# Selvi's Catering Private Limited Website (`selviscatering.in`)

Warm editorial static website inspired by the **Noshly** layout, populated with Selvi's Catering brochure data and official details from the company letterhead.

## Pages
- `/` — Home (Hero, stats strip, About split, Why Selvi's Catering, Services split, CTA banner, Featured Clients, Photo Carousel)
- `/about` — Story (Est. 1990), Vision & Mission, Operational Strength
- `/services` — All 6 catering & facilities verticals
- `/clients` — All 18 institutional, PSU/transit, and industrial clients
- `/certifications` — Statutory registrations, GSTIN (`33AAYCS9651A1Z0`), ISO 22000, MSME, NSIC, ESI/PF, FSSAI, IPCA
- `/contact` — WhatsApp-powered inquiry form + Registered Office, Chennai Admin Office, Operations Office, and Centralized Kitchens

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Cloudflare (Free Plan)
1. In **Cloudflare Dashboard → Workers & Pages → Create → Connect to Git**, select `mscsuriya/selviswebsite`.
2. Configure build settings:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
3. Click **Save and Deploy**.
4. Under **Domains & Routes / Custom domains**, add `selviscatering.in` and `www.selviscatering.in` (Cloudflare issues free SSL automatically).
5. SPA routing fallback is configured in `wrangler.jsonc` (`"not_found_handling": "single-page-application"`).
