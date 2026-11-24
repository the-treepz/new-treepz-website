# Treepz website

Next.js app (App Router). Shared navigation and footer live in `components/` and wrap every page from `app/layout.tsx`.

```bash
npm install
npm run dev
```

Routes:

- `/` — homepage
- `/about`
- `/blog?cat=stories|news`
- `/problem-we-solve`
- `/book-a-demo?product=parks|campus|school|staff|rideshare|interstate`

The original static pages (`index.html`, `about.html`, and the rest) are still in the repo as the design source. Product images and logos stay in `assets/` and are served from `/assets` through `public/assets`.

Sections marked `data-theme="light"` or `data-theme="dark"` switch the navbar between the light and dark pill as you scroll.
