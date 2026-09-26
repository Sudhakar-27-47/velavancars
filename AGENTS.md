## Project architecture

- React + Vite single-page marketing site assembled in `src/App.tsx` from feature folders under `src/components/{layout,hero,fleet,pricing,rental,process,faq,contact,social,ui}` — one responsibility per component, so sections stay independently editable.
- Content lives in `src/data/*` and `src/lib/constants.ts`; never hardcode business facts, prices or the WhatsApp number in components.
- Motion variants are centralized in `src/animations/` so easing and timing stay consistent.
- Custom UI primitives in `src/components/ui/` use lowercase-hyphen filenames (`action-button.tsx`, `pill.tsx`) to avoid case collisions with the shadcn files.
- Dark page bands use the scoped `.theme-dark` semantic token override, preserving component-level token usage and readable alternating themes.
- The hero carousel owns slide timing, directional transitions and swipe behavior locally while deriving vehicle facts and images from `src/data/cars.ts`.
- Production HTML is prerendered at build time: SEO meta tags live directly in `index.html`; `src/entry-server.tsx` renders `App` and the JSON-LD from `src/lib/seo.ts`, `scripts/prerender.mjs` bakes both into `dist/index.html`, and `src/main.tsx` hydrates it. Keep components render-safe on the server — touch `window`/`document` only inside effects or event handlers.
