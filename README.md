# Sourabh Gupta · Portfolio

Personal portfolio site for Sourabh Gupta, Full Stack Developer.

**Live site:** https://sourabh-portfolio-lyart.vercel.app

## Tech stack

- [React 19](https://react.dev) with [Vite 7](https://vite.dev)
- [MUI 7](https://mui.com) and Emotion for components and styling
- [Framer Motion](https://motion.dev) for animations
- [Lucide](https://lucide.dev) and MUI icons

## Getting started

Requires Node.js 20.19+ or 22.12+ (Vite 7's minimum).

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
```

## Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload |
| `npm run build`   | Build the production site into `dist/`    |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | Run ESLint over the project               |

## Project structure

```
public/              static assets (favicon / social preview image)
src/
  App.jsx            page layout, composes all sections
  theme.js           MUI theme
  constants/index.js site content: personal info, skills, projects, nav links
  components/        one component per section (Hero, About, Skills,
                     Projects, Experience, Contact, Navbar, Footer) plus
                     the binary matrix-rain background and eye-tracking logo
```

Most content changes (bio, social links, skills, projects) only need edits to
`src/constants/index.js`.

## Deployment

The site is deployed on [Vercel](https://vercel.com). Vercel detects Vite
automatically: the build command is `npm run build` and the output directory is
`dist`.
