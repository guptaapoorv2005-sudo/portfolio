# Apoorv Gupta’s portfolio

A Next.js App Router portfolio built with TypeScript, React, and Motion. The homepage pairs four scroll chapters with a procedural canvas illustration. Five case studies have permanent URLs, and the project archive is searchable by topic and technology.

## Local development

Use Node.js 22 or newer. From this directory run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. To create and serve the production build:

```sh
npm run build
npm run preview
```

The production preview runs on port 4175. `npm run typecheck` checks the TypeScript source.

## Editing the site

- `lib/projects.ts` contains project summaries, categories, contact information, demo URLs, and repository links.
- `lib/studies.ts` contains the case-study narratives and architecture steps. A matching project slug creates a page at `/work/<slug>/`.
- `components/SignalTour.tsx` contains the homepage chapters. `components/Waveform.tsx` draws the four signal surfaces and handles motion preferences.
- `app/about/page.tsx` contains experience, leadership, education, and competitive programming.
- `public/assets/` contains the self-hosted font, project art, and downloadable résumé.

## Deployment

`next build` generates `out/` with HTML for every route and its JavaScript and CSS. Set the host’s build command to `npm run build` and output directory to `out`. Serve directory indexes for nested paths. The existing Sites manifest also targets `out`. No API keys or hosted database are required.
