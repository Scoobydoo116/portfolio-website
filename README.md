# Rohan Kavali — Portfolio

Personal portfolio site built with Next.js (App Router), TypeScript, and Tailwind CSS. Statically exported for GitHub Pages.

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Editing content

All resume/profile content lives in one place: [`lib/data.ts`](lib/data.ts). Update your bio, skills, experience, projects, and education there — the page components just render it.

## Adding your resume

Drop your resume PDF into `public/resume.pdf` (exact filename). The "Download Resume" button on the Contact section links to `/resume.pdf`.

## Deploying to GitHub Pages

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys automatically on every push to `main`.

One-time setup after pushing to GitHub:

1. Go to your repo's **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab) — the site will publish to `https://<your-username>.github.io/portfolio-website/`.

The `next.config.ts` `basePath`/`assetPrefix` are already set for a repo named `portfolio-website`. If you rename the repo, update `repoName` in `next.config.ts` to match.

## Building locally

```bash
npm run build
```

Static output is written to `out/`.
