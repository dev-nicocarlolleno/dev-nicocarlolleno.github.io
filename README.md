# dev-nicocarlolleno.github.io

My portfolio site: who I am, what I build, and links to my projects.

Live at **https://dev-nicocarlolleno.github.io**

## Stack

- React + TypeScript, built with Vite
- All content (profile, skills, projects) is typed data in `src/content/profile.ts`
- Deployed by GitHub Actions on every push to `main` (lint, type check, build, publish to GitHub Pages)

## Run locally

```bash
npm install
npm run dev
```

## Adding a project

Add an entry to `projects` in `src/content/profile.ts`. The type checker enforces the fields.
