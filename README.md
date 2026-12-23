# Portfolio

Source for my portfolio site. React 19, TypeScript, Vite, React Router and Framer Motion.

## Run

```
npm install
npm run dev
```

Build with `npm run build`, output in `dist/`.

## Structure

- `src/pages/Home.tsx` the landing page: hero, about, skills, projects, contact, footer
- `src/pages/ProjectDetail.tsx` one route per project at `/work/:slug`
- `src/data/projects.ts` all project copy, links and stack in one file
- `src/components/` the sections, the top bar, the dock and the motion helpers
- `src/styles.css` tokens, layout and the responsive rules
- `public/shots/` project screenshots at 1280 and 640 wide, WebP
- `public/fonts/` self-hosted Inter Tight and JetBrains Mono, variable WOFF2

`vercel.json` carries the SPA rewrite, so a deep link like `/work/scravix` resolves on refresh.
