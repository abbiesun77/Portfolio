# Abbie — Personal Website

A fast, fully static personal portfolio site built with [Astro](https://astro.build),
React islands, Tailwind CSS and GSAP. Deployed on Cloudflare Pages.

This project started from the [BCMS Personal starter for Astro](https://github.com/bcms/starters/tree/master/astro/personal)
and was de-coupled from the BCMS CMS so all content lives as plain TypeScript/data
in `src/data.ts` — no external services, no API keys, no build-time CMS calls.

## Tech

- **Astro 5** (static output)
- **React** for interactive islands (animated titles, mobile menu, testimonials, contact form)
- **Tailwind CSS** for styling
- **GSAP** for the scroll-animated section titles
- All content is static — deployed straight to Cloudflare Pages

## Project structure

```
src/
  data.ts          # <- ALL site content lives here
  types.ts         # Content shapes used across the site
  components/      # UI components (Astro + React)
  layouts/         # Base HTML layout
  pages/           # Routes: /, /about, /services, /portfolio, /testimonials, /contact, /legal
public/            # Static assets (favicon, fonts, preview image)
```

## Develop

Requires Node.js 22.x and npm 10.x.

```bash
npm install
npm run dev
```

Visit http://localhost:4321.

## Edit content

Everything you see on the site is defined in `src/data.ts`:

- `homePageMeta` — hero title, intro, hero image
- `servicesPageMeta` + `services` — list of services with abbreviation, accent colour, price
- `aboutPageMeta` — about intro, education, work history, cover image, awards
- `portfolioPageMeta` + `portfolio` — portfolio items (slug, role, year, gallery images, theme colour)
- `testimonialsPageMeta` + `testimonials` — testimonial quotes and author avatars
- `legalPages` — privacy / terms / imprint text

Images are referenced by URL. To use your own, either drop files into `public/`
and reference them as `/your-image.jpg`, or point at any remote URL.

To change nav links / footer, edit `src/components/layout/Header.tsx` and `Footer.tsx`.

## Build

```bash
npm run build      # type-checks with astro check, then builds to dist/
npm run preview    # preview the production build locally
```

## Deploy to Cloudflare Pages

1. Push this repo to GitHub (https://github.com/abbiesun77/Portfolio).
2. In Cloudflare → **Workers & Pages → Create application → Pages → Connect to Git**.
3. Authorize Cloudflare to access the `abbiesun77/Portfolio` repository
   (you can scope the authorization to that single repo).
4. Configure the build:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** `NODE_VERSION = 22`
5. **Save and Deploy.** Cloudflare builds on every push to `main`.

## Custom domain (abbie.life)

1. In Cloudflare, add the domain `abbie.life` as a zone (if it isn't already).
   Make sure the domain uses Cloudflare's nameservers. If the registrar already
   uses Cloudflare DNS, skip to step 3.
2. In your Pages project → **Custom domains → Set up a custom domain** → enter
   `abbie.life`, then add `www.abbie.life` too if you want it.
3. Cloudflare will add the required DNS records automatically:
   - `abbie.life` → **CNAME** → `<your-project>.pages.dev`
   - `www.abbie.life` → **CNAME** → `<your-project>.pages.dev`
   If it asks you to add them manually, use CNAME records pointing at the
   `*.pages.dev` hostname shown in the dashboard. Do **not** proxy-off the record
   (leave the orange cloud on) so Cloudflare serves it over HTTPS.

Once DNS resolves (usually a few minutes) the site is live at `https://abbie.life`.

## License

Source is yours to adapt for personal use. Built on the BCMS starter (MIT).