# Angelia Aju Mathai — Research & Engineering Portfolio

A responsive Next.js portfolio with an editorial visual system and detailed case studies for research and engineering work.

## Run locally

- Node.js 20 LTS or 22 LTS recommended
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Production build

- `npm run build`
- `npm start`

## Deploy

Push this folder to GitHub and import it into Vercel as a Next.js project.

## Before public launch

1. Add the approved CV PDF at `public/Angelia-Aju-Mathai-CV.pdf` (the homepage CV link points to this path).
2. Add a LinkedIn URL in `data/profile.ts` if you want it linked.
3. Review all public project details and report-reported metrics.
4. Confirm the Oracle description complies with confidentiality obligations.
5. Verify the public repository URLs and ensure they are the intended repositories.

## Portfolio content

- `data/profile.ts` — profile, academic figures and contact details
- `data/projects.ts` — research and engineering case studies
- `app/page.tsx` — homepage
- `app/projects/[slug]/page.tsx` — individual project pages
- `public/images/` — supplied architecture diagrams

## Research projects

- Shift Algebra: Forecasting Model Behaviour Under Composed Image Transformations
- Deep-POMCP: Neural Belief-Space Planning for Multi-Agent Pursuit–Evasion
- EHC-CycleGAN: CBCT-to-Synthetic CT Translation for Radiation Therapy

## Engineering projects

- PantrySync — Flutter, Wokwi/MicroPython, Azure IoT Hub, Node.js and Cosmos DB
- Scalable Lightweight Microservice Architecture — Docker, API gateway, Prometheus and Grafana
- Code.INIT() User Management Platform — Angular, Spring Boot, JWT, Docker, Prometheus and Grafana
- Production-Style RAG Pipeline — Airflow, OpenSearch, PostgreSQL, LlamaIndex and Langfuse

The case studies distinguish implemented and documented components from future work. Research metrics are attributed to the supplied résumé or reports and are not independently revalidated by this site.

## Redesign notes

- Five themes (Paper, Night, Slate, Sepia, High contrast) are defined as CSS variables at the top of `app/globals.css`. The choice is saved in localStorage and defaults to the visitor's system setting.
- Fonts are self-hosted through `@fontsource` packages (no Google Fonts request).
- Set `NEXT_PUBLIC_SITE_URL` to your real domain so the sitemap, robots.txt and Open Graph URLs are correct.
- The CV button appears only when `public/Angelia-Aju-Mathai-CV.pdf` exists. LinkedIn appears only when `linkedin` is set in `data/profile.ts`.
- Publications, statement of purpose and recommenders are hidden. Turn them on in the `optional` block of `data/profile.ts`.
