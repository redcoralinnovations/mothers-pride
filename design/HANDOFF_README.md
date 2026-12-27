# Mother's Pride — Website design and development handoff
**RCI | Design baseline v1 | December 2026**

The purpose of this package is to implement the agreed visual direction in the finalized Next.js App Router application, not to create yet another design. The architecture baseline is Next.js 16.5.3, React, TypeScript, Tailwind CSS/custom CSS and Turbopack, with statically generated public pages and a server-side order Route Handler. This package contains references, source and provisional images, a Copilot starting prompt, a design specification, implementation requirements, and an SEO/AEO launch checklist.

## Start here
1. Extract this archive. Read this README and `COPILOT_START_PROMPT.md`.
2. In the Mother's Pride repository, preserve the existing `design/` and `src/assets/` paths and filenames. Do not overwrite unrelated application files or move supplied runtime assets to `public/`.
3. Open the project in VS Code, using GitHub Copilot Chat/Agent mode. Paste the full contents of `COPILOT_START_PROMPT.md`. Ensure it can read `AGENTS.md`, the files listed in the prompt and the relevant installed Next.js guides under `node_modules/next/dist/docs/`. If image understanding is available, attach `design/references/master-version-2.webp` explicitly; otherwise open it alongside the preview yourself.
4. Approve Copilot's initial implementation plan, then have it build the design system and homepage only. Run, inspect, and approve the desktop and mobile previews before asking it to build the remaining screens. Use the phase instructions in `design/IMPLEMENTATION_PLAN.md`.
5. Confirm product facts, pack sizes, prices, labels, contact information, domain, order destination, privacy information and claims with the client before public launch. The draft data and provisional imagery are **not** production-approved content.

## Reference hierarchy — do not change it
- **Master:** `design/references/master-version-2.webp` — authoritative for brand aesthetic, hero composition, botanical decorations, header, benefits strip and initial product showcase.
- Other desktop and mobile mockups are supporting references for layout and interactions, not competing design systems.
- Written design specification overrides overcrowded product details and any inconsistent mockup styling. The updated hero photo in `src/assets/hero/health-mix-hero.webp` should replace only the photography, not reinvent the hero layout.
- The earlier Mother's Pride logo in `src/assets/branding/pride-logo.webp` is the selected logo; ignore the later alternative. Product photos may still carry the old Mother's Millets label. Do not digitally relabel actual packs.
- Render all website text, navigation, forms and controls in accessible HTML; **never use a mockup screenshot as a page background**.

## Files
| File | Purpose |
|---|---|
| COPILOT_START_PROMPT.md | Paste into Copilot to start work |
| design/DESIGN_SPECIFICATION.md | Visual system, page architecture, responsive layout |
| design/IMPLEMENTATION_PLAN.md | Next.js App Router architecture, ordering, phase-by-phase execution |
| design/SEO_AEO_CHECKLIST.md | Search and answer-engine optimization from day one |
| design/ASSETS_AND_CONTENT.md | Image manifest, usage, outstanding client facts |
| design/ACCEPTANCE_CHECKLIST.md | Review gates and launch criteria |
| design/product-data-draft.json | Non-production data template |
| design/references/ | Approved direction and supporting desktop/mobile mockups |
| design/source-photos/ | Original low-resolution product photos and alternate Health Mix image |
| src/assets/ | Runtime-ready image assets, replaceable by path |

This is a design and implementation handoff within the application repository. It does not implement the site, change WordPress, select a paid service, or configure live email. Use the separate RCI development thread for implementation and environment decisions.
