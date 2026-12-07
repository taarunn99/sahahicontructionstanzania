<p align="center"><img src=".github/banner.svg" alt="sahihicc.com. Construction chemicals, Dar es Salaam." width="100%"/></p>

<p align="center">
  <a href="https://sahihicc.com"><img src="https://img.shields.io/badge/Live-sahihicc.com-2bb673?style=for-the-badge" alt="Live site"/></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs" alt="Next.js 16"/>
</p>

# sahihicc.com

Catalogue site for **Sahihi Construction Chemicals Limited**, Dar es Salaam: authorized distributor of Mapei, Oriental Yuhong and X-Calibur. The company's first website: before it, the domain carried only email.

## The challenge

A new site for a market where buyers search in English and Swahili, with product data spread across supplier catalogues that do not always agree. It had to be fast on mobile networks, rank for the brands it carries, and never state a fact it could not source.

## What was built

- A product catalogue with a quote list, WhatsApp and an enquiry form. No prices, by design.
- English and Swahili content.
- 3D product visuals modelled in Blender.
- Every company fact traced to a source, and every catalogue conflict recorded rather than guessed.
- DNS and company mail set up alongside the site.
- Built on the gcbuae.com system: Next.js 16, React 19, Tailwind v4, GSAP, Motion, Lenis.

## Run it

```bash
npm install
npm run dev              # http://localhost:3000
npm run check            # typecheck + lint + build + audits
scripts/lighthouse.sh    # mobile Lighthouse on the production build
```

Keep the working copy in `~/dev/sahihicc`. Never an iCloud-synced folder.

## Where things are

| Read | For |
|---|---|
| `CLAUDE.md`, `AGENTS.md` | conventions for anyone (or any agent) writing code here |
| `GOVERNANCE.md` | the binding rules: priorities, fact law, budgets, checks |
| `SEO-STRATEGY.md` | the query registry, route map, title system, 90-day plan |
| `DESIGN-CONCEPT.md` | palette, type, imagery, signature elements |
| `DESIGN-HANDOFF.md` | the full gcbuae system this site inherits |
| `docs/OPEN-QUESTIONS.md` | what the owner still has to decide or supply |
| `docs/CATALOGUE-EXTRACTION.md` | the 53 products and every source conflict |
| `docs/COMPETITOR-AUDIT-2026-11.md` | who we are up against |
| `docs/SOURCE-FACTS.md` | where each company fact comes from |
| `docs/IMAGE-PROVENANCE.md` | logo extraction and the image queue |
| `docs/DEPLOY-CHECKLIST.md` | launch gates |
| `docs/research/` | the fourteen research reports |

## Two rules

1. No prices on the site, ever.
2. No invented facts.

---

Built by [Tarun Shukla](https://tarunshukla.com) · [GitHub](https://github.com/taarunn99) · [LinkedIn](https://www.linkedin.com/in/tarun-shukla-941054329/)
