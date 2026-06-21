# Portfolio

An immersive portfolio presenting AI, automation, and agentic systems as a working engine room.

## Stack

- Next.js
- TypeScript
- React Three Fiber
- Tailwind CSS
- Framer Motion
- Zustand

## Two viewing modes

- **Immersive engine room** — an interactive 3D experience for exploring each system.
- **Fast lane** — a server-rendered, accessible portfolio for mobile devices, reduced-motion
  preferences, and quick browsing.

Portfolio content is maintained in `content/portfolio.ts`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before committing changes, run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment

The project is ready for deployment on [Vercel](https://vercel.com). Import the GitHub repository
and use the default Next.js build settings.
