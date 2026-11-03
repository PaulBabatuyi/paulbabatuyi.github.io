# Paul Babatuyi — Systems, Product & Research Portfolio

My personal website and technical blog built with Astro and the Cactus theme.

## About

A cross-disciplinary software portfolio emphasizing system architecture, product and user journeys, technical support and quality, security across client/server/cloud and AI-integrated systems, education, and agricultural data.

## Portfolio sections

- `/` — Selected systems and professional positioning
- `/about/` — Approach and background
- `/experience/` — Engineering, reliability, teaching, and product work
- `/notes/` — Software design and implementation case studies
- `/support-quality/` — Technical product support and quality engineering
- `/research/` — Conventional and AI-integrated security research
- `/field-research/` — Sensor-assisted agriculture and data collection
- `/posts/` — Technical writing

## Local development

Use Node.js 22 and pnpm 10:

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm dev
```

The repository is an Astro static site deployed on Vercel. Project case studies live in `src/content/note/`, experience in `src/content/experience/`, and major pages in `src/pages/`.

## Evidence and editorial rules

Describe demonstrated work and link to inspected source. Label conceptual workflows and ongoing research. Do not invent deployment, performance metrics, client outcomes, production incidents, certifications, hardware specifications, or security findings. Keep private test artifacts and credentials out of the site.

Prioritize system boundaries, invariants, reliability, UX, testing and trade-offs. Tools and languages belong in implementation notes rather than defining the professional narrative.

## Contact

- Website: [paulbabatuyi.app](https://paulbabatuyi.app/)
- Email: paulbabatuyi@gmail.com
- GitHub: [@paulbabatuyi](https://github.com/paulbabatuyi)
- LinkedIn: [paulbabatuyi](https://linkedin.com/in/paulbabatuyi)
