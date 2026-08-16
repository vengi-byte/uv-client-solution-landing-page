# UV Client Solution System — Landing Page

A React + Tailwind CSS landing page for UV Client Solution System.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

`npm run build` outputs an optimized static build to `dist/`, ready to deploy to any static host (Vercel, Netlify, S3, etc).

## Project structure

```
src/
  components/        one file per landing page section
  components/ui/      shared primitives (Button, Container, icons, scroll-reveal)
  App.jsx             assembles all sections in order
  index.css           Tailwind entry + small global rules
```

## Notes

- Node.js was installed via a portable (no-admin) build to `%LOCALAPPDATA%\NodePortable`, since winget's MSI installer required an interactive UAC prompt that wasn't available in this session. It's already on your user PATH — a new terminal window will pick it up automatically. If `node`/`npm` aren't found, restart your terminal.
- All CTAs currently point to on-page anchors (`#contact`, `#audit-request`, `#strategy-call`). Wire these up to your real booking/form links before launch.
- Icons are hand-authored inline SVGs (no icon library dependency) to keep the bundle small.
