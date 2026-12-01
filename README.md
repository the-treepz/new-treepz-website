<<<<<<< HEAD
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
=======
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
>>>>>>> origin/feature/main
