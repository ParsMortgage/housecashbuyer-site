# housecashbuyer.ca

Next.js website for House Cash Buyer: cash home buying in the GTA and Southern Ontario, plus an investor partner page.

## Pages
- `/` seller landing page with cash offer form
- `/how-it-works`, `/faq`, `/about`, `/contact`, `/privacy`
- `/investors` buy, renovate, resell model with investor inquiry form
- `/areas` and `/areas/[city]` local SEO pages for 18 GTA and Southern Ontario cities (edit `src/lib/cities.ts`)
- `sitemap.xml`, `robots.txt`, JSON-LD (LocalBusiness, FAQPage, Service, Breadcrumbs)

## Before launch
1. Set the real phone number and email in `src/lib/site.ts`.
2. Configure lead delivery (see `.env.example`): Resend email and/or a webhook (Zapier, Make, CRM). Without it, leads are only written to the server log.
3. Have a lawyer review the investor page wording for Ontario securities rules.

## Develop
```bash
npm install
npm run dev
```

Deploy on Vercel: import the repo, add the environment variables, and point housecashbuyer.ca at it.
