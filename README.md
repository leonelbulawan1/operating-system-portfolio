# Operating Systems Portfolio — Leonel C. Bulawan

Web portfolio for **CS 412 Operating Systems** (BSCS 4-1, Sorsogon State University – Bulan Campus),
built on the Pixelize Next.js template.

## Pages

| Menu | Route | Content |
|---|---|---|
| Home | `/` | Intro, counts, section cards, featured lab |
| Progress Assessment | `/progress-assessment/` | Modules 1–7, each with View (in-page PDF viewer) and Download |
| Assignments | `/assignments/` | Pre-Test Essay Questions |
| Laboratory Activities | `/laboratory-activities/` | Labs 1–3 with photos, objectives, members, results, PDF; Lab 2 has the Rufus video |

## Editing content

Everything shown on the site is in **`src/app/data/portfolio.ts`**. To add a new module, assignment or lab:

1. Put the PDF in `public/files/` (and any images in `public/images/portfolio/`, video in `public/videos/`).
2. Add an entry to the matching list (`modules`, `assignments` or `labs`) in `portfolio.ts`.

Icons come from the Solar and Tabler sets and are bundled offline by `scripts/build-icons.mjs`
(runs automatically before `dev` and `build`).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build a static site

```bash
npm run build    # output goes to ./out
```

Upload the `out` folder to any static host (Netlify, Vercel, GitHub Pages, school server).
If the site lives in a sub-folder (e.g. `https://username.github.io/os-portfolio/`), build with
`BASE_PATH=/os-portfolio npm run build`.

## Deploy to GitHub Pages

Push this project to a GitHub repository's `main` branch, then in the repo go to
**Settings → Pages → Source: GitHub Actions**. The included workflow
(`.github/workflows/deploy.yml`) builds and publishes the site automatically, using the
repository name as the base path.

## Credits

Template: Pixelize by [GetNextJs Templates](https://getnextjstemplates.com/), distributed by [ThemeWagon](https://themewagon.com) (MIT).
