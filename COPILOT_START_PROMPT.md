# Master prompt — Mother's Pride website
Paste this prompt into GitHub Copilot Chat/Agent in the actual repository.

---

Act as a senior Next.js App Router engineer and an experienced food-brand UX/UI designer working for RCI. Build the new Mother's Pride website as a premium, warm, natural, carefully art-directed food and traditional-products brand. This is a product catalogue/brand site with order-request functionality, not a conventional full e-commerce checkout. The site replaces the current WordPress site at https://mothersmillets.com/. The brand was formerly Mother's Millets.

## Read these files first
- `design/DESIGN_SPECIFICATION.md`
- `design/IMPLEMENTATION_PLAN.md`
- `design/SEO_AEO_CHECKLIST.md`
- `design/ASSETS_AND_CONTENT.md`
- `design/ACCEPTANCE_CHECKLIST.md`
- `design/product-data-draft.json`
- **`design/references/master-version-2.webp`** (main visual reference)
- Supporting images in `design/references/` including `mobile/`
- Images already supplied in `src/assets/`

Inspect the existing repository structure, package configuration, routes, styles, dependencies and coding conventions. Read `AGENTS.md` and the relevant installed documentation under `node_modules/next/dist/docs/` before implementation because this repository's Next.js version may differ from prior conventions. Do not replace the existing stack or delete code unnecessarily. The finalized baseline is Next.js 16.5.3 with App Router, React, TypeScript, Tailwind CSS/custom CSS, Turbopack, Node.js 22.24.0 and npm, with reusable components and a local JSON product catalogue maintained by RCI.

Use Server Components for pages, layouts and non-interactive content by default. Add narrowly scoped Client Components only for state, event handlers, browser APIs and interactive behavior such as mobile navigation, selectors, cart/drawer, localStorage persistence and forms. Keep the React cart Context provider as deep as practical rather than turning the whole app into a Client Component. Public pages must be statically generated with meaningful route-specific initial HTML; a client-only SPA shell is not sufficient. Cache Components are disabled in `next.config.ts`. Build every approved product route from the local catalogue with `generateStaticParams`, export `dynamicParams = false`, and preserve `notFound()` handling for missing catalogue entries. Use `src/app/not-found.tsx` for the custom not-found UI; do not create a standalone `/404` route, and verify unmatched URLs and unknown product slugs return an actual HTTP 404 response. Do not configure `output: 'export'` or otherwise use static-only export mode: the app requires a server-side POST Route Handler for secure email order requests. Vercel is the proposed deployment platform.

## Non-negotiable visual direction
Use the *original Version 2* image as the single source of visual truth. Preserve the ivory background, warm oat tones, charcoal type, controlled brand pink accent, olive/gold botanical details, elegant spacing and real photographic feeling. Reproduce the hero's left-edge leaf treatment, type hierarchy, underline, two CTA arrangement, right-hand photography, curved accents, benefits strip and product showcase layout from that reference. Use `src/assets/hero/health-mix-hero.webp` for the updated hero photograph, and the selected original Pride logo `src/assets/branding/pride-logo.webp`. Do not change the hero to a centered generic template, invent new artwork or substitute other generated packaging. The newer hero asset is photography only: the headline and buttons remain live HTML. Reuse the supplied botanical asset sparingly and do not add decorative leaves everywhere.

Make a premium, professionally designed site, not a customized WordPress theme, a generic AI site, or a dashboard. Avoid repeated generic cards, oversized rounded capsules, neon gradients, glass effects, big shadows, random icon grids, gratuitous stickers/numbers, AI-written filler, needless animation and excessive visual density. Follow the visual hierarchy of the master even where supporting mockups differ. Do not use screenshot images as interface components. Implement shared design tokens and typography, consistent buttons, inputs, spacing, navbar, footer, product image treatment, card geometry and responsive behavior.

## Product details — important revision
The existing detail mockups are overly crowded. Do NOT copy them literally. Give the main product photograph and buying information ample breathing room. Show title, concise verified product description, price, pack-size selector, quantity, add-to-order, and optional direct WhatsApp action in the main area. Defer ingredients, nutrition, preparation, storage, and other details to spacious content sections or accessible accordions below; show only relevant, verified data. Do not show multiple dense icon grids, cramped panels or all details next to the buy button. A premium uncluttered experience is more important than matching every small detail in a mockup. Keep one H1, simple H2 headings, and visible accessible page content.

## Pages and behavior
- Home: master Version 2 above the fold then the agreed lower sections from specification.
- Product catalogue; individual product detail routes for five products.
- About Us; Health & Benefits; Contact; testimonials as a homepage section or verified content as specified.
- Order drawer/summary and order-details submission, with shared cart state across all routes.
- Two ordering paths: email-based order request through a secure App Router Route Handler (for example `src/app/api/orders/route.ts`), and WhatsApp pre-filled message. The server must validate catalogue selections and recalculate totals rather than trusting client values. No payments, accounts, checkout gateway, admin panel, complex inventory or database unless separately approved. Do not imply an order has been accepted or a WhatsApp message sent merely because the composer opened.
- One responsive app, one codebase and design system for desktop/tablet/mobile; use mobile references to guide adaptation rather than separate components that duplicate content.
- Product details must come from maintainable JSON data with stable IDs, slugs, variant IDs, image paths, factual content, allowed quantities and prices represented in integer paise. Draft values are for internal preview only until approved. Never invent customer reviews, nutritional values, certifications, origin, age suitability, ingredients, product claims, contact details or availability.

## SEO, AEO and quality are required from initial build
Follow `design/SEO_AEO_CHECKLIST.md` during implementation. Use the Next.js Metadata APIs (`metadata`/`generateMetadata` in Server Components), `metadataBase`, canonical alternates, and App Router `src/app/sitemap.ts` and `src/app/robots.ts` conventions. Use route-specific titles, descriptions and social metadata, appropriate verified JSON-LD, crawlable links, logical headings and semantically structured, concise answers to relevant real questions. Ensure initial public HTML includes meaningful content and metadata. Content must make sense to people, traditional search engines, and AI answer systems. Accessible forms, images, navigation, keyboard flow, focus management, mobile layout, fast loading, valid semantics, responsive assets and error states are part of the baseline; do not defer these to a separate later rework. Do not use fabricated or unsupported structured data. Preserve the legacy site's SEO through an audited redirect map and migration process. Do not publish unverified health claims or promise AI citations/rankings.

Use `next/image` for content imagery and static image imports from the existing `src/assets/` hierarchy where appropriate so Next.js can infer intrinsic dimensions and prevent layout shift. Preserve the asset paths and do not move the supplied assets to `public/`. Keep meaningful alt text factual and decorative images silent. The likely LCP hero must be loaded appropriately for this installed Next.js version; do not rely on outdated image props without checking the installed docs.

## Execution workflow
First, respond with:
1. Current repository assessment and what already exists.
2. Proposed App Router routing/rendering approach, Server/Client Component boundaries, files/components, token structure and product-data design.
3. How you will match the master reference and how you will verify responsive views and crawlable HTML.
4. Integration unknowns and client approval items (particularly email provider, Route Handler deployment/runtime, order details, rebrand, photos, verified product facts, domain and legal content).
5. A concrete Phase 1 plan and tests. **Wait for approval before making substantial changes.**

After my approval, implement **Phase 1 only**: shared visual tokens, typography, page shell/navigation/footer and responsive homepage using supplied assets. Keep the homepage coherent and faithful to original Version 2. Run lint/build/tests and review with screenshots at desktop and mobile widths. Stop and provide a clear summary of changed files, screenshots or how to preview, verification results, difficulties and any deviations. Do not automatically start subsequent phases until I approve this visual foundation.

For subsequent phases follow `design/IMPLEMENTATION_PLAN.md`; preserve approved styling, avoid regressions and use the acceptance checklist. If a decision is not specified, choose the least surprising accessible solution, communicate significant changes, and never resolve missing business facts by making them up.

---
