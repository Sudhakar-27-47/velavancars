# Velavan Self Drive Car Rental

Marketing site for Velavan Self Drive Car Rental, Tirumangalam, Madurai.

## Development

Requires Node.js 22+.

```sh
npm install
npm run dev
```

- `npm run build` — production build (SSR via Nitro)
- `npm run preview` — preview the production build
- `npm run lint` — lint the project

## SEO

- Site URL, business facts and contact numbers live in `src/lib/constants.ts`. Update `BUSINESS.siteUrl` to the production domain before deploying — canonical URLs, Open Graph tags, JSON-LD and the sitemap all derive from it.
- `public/sitemap.xml` and `public/robots.txt` also reference the domain.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
