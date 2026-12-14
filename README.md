# Angelia Aju Mathai — Research & Engineering Portfolio

A responsive Next.js portfolio with detailed case studies spanning decision-making under uncertainty, machine learning, medical-image translation and dependable software systems.

## Research case studies

| Project | Focus | Research brief |
|---|---|---|
| [Shift Algebra](https://angelia-one-beta.vercel.app/projects/shift-algebra) | Forecasting classifier behaviour under composed image transformations | [SHIFT-ALGEBRA.md](SHIFT-ALGEBRA.md) |
| [Deep-POMCP](https://angelia-one-beta.vercel.app/projects/deep-pomcp) | Neural belief-space planning for decentralized multi-agent pursuit–evasion | [DEEP-POMCP.md](DEEP-POMCP.md) |
| [EHC-CycleGAN](https://angelia-one-beta.vercel.app/projects/ehc-cyclegan) | Edge- and HU-conditioned CBCT-to-synthetic-CT translation | [EHC-CYCLEGAN.md](EHC-CYCLEGAN.md) |

Supporting reports:
- [Deep-POMCP capstone report](public/Deep-POMCP.pdf)
- [EHC-CycleGAN report](public/Edge-HU%20Conditioned%20CycleGAN.pdf)
- [Shift Algebra report](public/ShiftAlgebra.pdf)

## Engineering case studies

- PantrySync — Flutter, Wokwi/MicroPython, Azure IoT Hub, Node.js and Cosmos DB.
- Scalable Lightweight Microservice Architecture — Docker, API gateway, Prometheus and Grafana.
- Code.INIT() User Management Platform — Angular, Spring Boot, JWT, Docker, Prometheus and Grafana.
- Production-Style RAG Pipeline — Airflow, OpenSearch, PostgreSQL, LlamaIndex and Langfuse.
- Smritim — Flutter client, Node.js backend and medication-adherence / adverse-drug-reaction reporting workflows.

## Run locally

- Node.js 20 LTS or 22 LTS recommended
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Production build

- `npm run build`
- `npm start`

## Repository structure

- `data/profile.ts` — profile, academic figures and contact details
- `data/projects.ts` — research and engineering case studies
- `app/page.tsx` — homepage
- `app/projects/[slug]/page.tsx` — individual project pages
- `public/images/` — architecture diagrams
- Root-level research briefs — concise project summaries, methods, reported results and scope notes

## Deployment

Push this repository to GitHub and import it into Vercel as a Next.js project. Set `NEXT_PUBLIC_SITE_URL` to the deployed domain so sitemap, robots.txt and Open Graph URLs resolve correctly.

## Evidence and scope

The case studies distinguish implemented and documented components from future work. Reported research results are presented with their stated evaluation settings and limitations; they should not be read as evidence of clinical readiness, physical-robot deployment or generalization beyond the documented experiments. Review project details and confidentiality constraints before public updates.

## Design notes

- Five themes (Paper, Night, Slate, Sepia, High contrast) are defined in `app/globals.css`.
- Fonts are self-hosted through `@fontsource` packages.
- The CV button depends on `public/Angelia-Aju-Mathai-CV.pdf`.
- LinkedIn appears only when `linkedin` is set in `data/profile.ts`.
