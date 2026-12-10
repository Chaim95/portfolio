# chaimashkenazi.com

The personal site of Chaim Ashkenazi, a software engineer who builds real-time C++ systems.
The site is designed like the operator screen of a system he might build: calm graphite panels,
colour only where it means something, and numbers that are actually measured.

## Stack

| Layer | Tool |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) (App Router) with React and TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com), tokens from the Control Room design system in `app/globals.css` |
| Type | [Recursive](https://fonts.google.com/specimen/Recursive) through `next/font`, using its `MONO` axis for data |
| Hosting | [Vercel](https://vercel.com): a preview for every pull request, production from `main` |

## Run it locally

Requires Node.js 22 (pinned in `.nvmrc` and in `package.json` engines, which Vercel reads).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript, no output
```

## How a change reaches the site

1. Work on a short branch, such as `feat/hero-section`.
2. Commit with [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `chore:`).
3. Open a pull request. Vercel builds it and comments with a preview URL.
4. Merge to `main`. Vercel builds and serves it at the production domain.

## Project structure

```
app/
  layout.tsx    root layout: font, metadata, <html> and <body>
  page.tsx      the home page
  globals.css   Tailwind import and design tokens
public/         static files served as they are
```

## Design

- Design system: Control Room (tokens, components and usage rules).
- Rule of colour, from the ISA-101 standard for control rooms: grey is normal; cyan is live or clickable,
  green is running, amber is worth a look, red is a real error.
- Every value the site displays is real: measured in the visitor's browser or read from the build.
