# chaimashkenazi.com

The personal site of Chaim Ashkenazi, a software engineer who builds real-time C++ systems.
The site is designed like the operator screen of a system he might build: calm graphite panels,
colour only where it means something, and numbers that are actually measured.

## Stack

| Layer     | Tool                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------ |
| Framework | [Next.js](https://nextjs.org) (App Router) with React and TypeScript                                         |
| Styling   | [Tailwind CSS v4](https://tailwindcss.com), tokens from the Control Room design system in `app/globals.css`  |
| Type      | [Recursive](https://fonts.google.com/specimen/Recursive) through `next/font`, using its `MONO` axis for data |
| Hosting   | [Vercel](https://vercel.com): a preview for every pull request, production from `main`                       |
| Quality   | ESLint, Prettier, Husky with lint-staged, GitHub Actions, Dependabot                                         |

## Run it locally

Requires Node.js 22 (pinned in `.nvmrc` and in `package.json` engines, which Vercel reads).

```bash
npm install            # also installs the Git pre-commit hook
npm run dev            # http://localhost:3000
npm run build          # production build
npm test               # unit tests (Vitest)
npm run check          # type check, lint, tests and formatting, as CI runs them
npm run format         # fix formatting
```

## How a change reaches the site

1. Work on a short branch, such as `feat/hero-section`.
2. Commit with [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `chore:`).
   A pre-commit hook runs ESLint and Prettier on the staged files.
3. Open a pull request. Two things run on it:
   - **CI** (GitHub Actions): type check, lint, unit tests, formatting and a production build. The `Checks` job must pass before merging.
   - **Vercel** builds a preview and comments with its URL.
4. Merge to `main`. Vercel builds and serves it at the production domain.

Dependabot opens weekly pull requests for dependency updates, which go through the same checks.
`package-lock.json` is kept in step by a workflow that commits it back whenever `package.json` changes.

## Project structure

```
app/
  layout.tsx      root layout: font, metadata, <html> and <body>
  page.tsx        the home page: composes the sections
  globals.css     Tailwind import and design tokens
components/       Panel, StatusChip, ButtonLink, TagList, header and status bar
  sections/       one component per page section
content/          everything the site says, as typed data (edit text here)
  instruments/    the live readings: oscilloscope, page load, edge region (client components)
lib/              build information, ring buffer, edge regions (with *.test.ts beside them)
app/api/edge/     route handler: which Vercel edge region served the visitor
assets/           images imported by components (optimised by next/image)
public/           static files served as they are
  cv/             the downloadable CV (a version without the phone number)
```

## Design

- Design system: Control Room (tokens, components and usage rules).
- Rule of colour, from the ISA-101 standard for control rooms: grey is normal; cyan is live or clickable,
  green is running, amber is worth a look, red is a real error.
- Every value the site displays is real: measured in the visitor's browser or read from the build.
