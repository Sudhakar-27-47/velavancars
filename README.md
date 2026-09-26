# Velavan Self Drive Car Rental

Marketing site for Velavan Self Drive Car Rental, Tirumangalam, Madurai.

## Development

Requires Node.js 22+.

```sh
npm install
npm run dev
```

- `npm run build` — production build: client bundle, then a server render that prerenders `dist/index.html` for SEO
- `npm run typecheck` — TypeScript check
- `npm run preview` — preview the production build
- `npm run lint` — lint the project

## SEO

- Site URL, business facts and contact numbers live in `src/lib/constants.ts`. Update `BUSINESS.siteUrl` to the production domain before deploying — JSON-LD structured data derives from it.
- Title, description, canonical, Open Graph and Twitter tags are written directly in `index.html`; `public/sitemap.xml` and `public/robots.txt` also reference the domain. Update all of them if the domain or pricing changes.

## Deployment

Static output in `dist/`. On Vercel, `vercel.json` sets the build command, output directory and security/cache headers; unknown paths are served `public/404.html` with a 404 status.

## Built with

- Vite
- TypeScript
- React
- Tailwind CSS
