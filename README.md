# Freelance Rate Calculator

A UK market-based pricing calculator for freelancers and small agencies. Set your hourly rate, pick a project type and scope, add optional extras — get a single quote price you can use in a proposal.

**Live:** [calculator.emberzo.com](https://calculator.emberzo.com)

Built by [Emberzo](https://emberzo.com) — React, TypeScript, Vite, Tailwind. Pricing data from UK freelance rates research 2024–2025.

## Repo structure

- **`app/`** — Vite + React app (the calculator). Deploy this to Vercel with **Root Directory** set to `app`.
- **`PRICING_CALCULATOR_CONFIG.md`** — Research-backed pricing tiers and add-ons.
- **`RESEARCH_ALIGNMENT.md`** — How the app’s numbers align with the research.
- **`CASE_STUDY_EMBERZO.md`** — Case study for the build.
- **`uk-freelance-rates-2024-2025.md`** / **`.json`** — Source research (Parallel).

## Run locally

```bash
cd app && npm install && npm run dev
```

## Deploy (Vercel)

1. Import this repo in Vercel.
2. Set **Root Directory** to `app`.
3. Build command: `npm run build` (default).
4. Output directory: `dist` (default).
5. Add domain **calculator.emberzo.com** in Project Settings → Domains.

## Licence

MIT.
