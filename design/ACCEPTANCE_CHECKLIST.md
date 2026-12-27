# Acceptance checklist
Review every phase; do not launch until relevant items pass. Record evidence and any approved exceptions.

## Visual baseline — approve first
- [ ] At desktop, original Version 2 is recognizably recreated: logo, warm ivory/pink/olive palette, aligned header, split hero and live headline, original left botanical placement and pink accent, actual-carton-based hero photography, correct CTA treatment, trust strip and showcase. No other mockup overrides master.
- [ ] Hero photo feels coherent with background and doesn't look like pasted box or plastic AI pack; no invented label accepted as fact. Final refinement of crop/leaf position through CSS, review visually with RCI.
- [ ] Product card images stay consistent/contained, handles pack aspect ratios, not distorted.
- [ ] Professional independent food brand style: airy, intentional, human, not repeated generic AI template. No filler copy, decorative labels or excessive cards/shadows. Consistent tokens, fonts, spacing and buttons across pages.
- [ ] Detail page enlarged whitespace, clear main purchase block, additional details below; no dense icon/list cluster. Relevant accurate information remains accessible.
- [ ] Compare at 1440px, 1280px, tablet, 390px and 360px (also 320px for overflow); same responsive codebase. No overflowing or clipped text, sticky UI obstruction, tiny controls or inaccessible content.
- [ ] Use approved earlier logo; original photos as appropriate; no screenshot-as-website implementation.

## Functional
- [ ] Products come from shared local JSON; Cache Components remain disabled, `generateStaticParams` creates every approved `/products/[slug]` route at build time, `dynamicParams = false` prevents fallback routes, missing entries retain `notFound()` handling, links/variants are correct, and no product facts are hardcoded in duplicate.
- [ ] Add/update/remove item, multiple sizes, quantity bounds, exact subtotal, empty drawer; persists safe cart across routes; handles changed catalogue, corrupt stored data.
- [ ] Public pages/layouts remain Server Components by default. Client Components are limited to interactive islands; cart Context/localStorage work without forcing the full page tree into the client bundle.
- [ ] Order summary panel keyboard-accessible; traps/restores focus, Escape closes; mobile order action usable.
- [ ] Order form validates required data and displays actual success/failure/retry; a server-side App Router POST Route Handler validates trustworthy catalogue data and recalculates subtotal; secure email destination/test is verified, with rate limit/spam defense and no duplicate or false success. Secrets stay server-only.
- [ ] WhatsApp composer uses approved business number and correctly encoded selected products/quantity/price; works desktop/mobile; no mandatory web-order form; UI says request not sent until user sends it themselves.
- [ ] No payment/account/stock/shipping commitments not actually implemented. Contact functionality valid. Private data handled appropriately, secrets server-only. Production order enabled only with approved catalogue and working service.

## SEO/AEO/a11y/performance
- [ ] Run every relevant item in SEO_AEO_CHECKLIST.md. Verify `next build` marks intended public routes as static/prerendered and inspect deployed initial HTML for home/catalogue/all product/content routes; confirm headings, internal links, canonical and metadata.
- [ ] Next.js Metadata APIs, `metadataBase`, canonical alternates, `src/app/sitemap.ts` and `src/app/robots.ts` produce correct output. Structured data is valid and contains only visible verified facts; confirm preview noindex/protection and operational pages excluded. The custom 404 uses `src/app/not-found.tsx`, with no standalone `/404` route; direct requests for unknown products and unmatched URLs return HTTP 404.
- [ ] Client confirms claim accuracy; no misleading AI label text, unverified product facts or fake testimonials. Useful concise answers, genuine unique copy.
- [ ] Keyboard-only nav/cart/form; focus states, labels/errors and announcements; contrast target WCAG 2.2 AA; reduced motion; test with basic screen reader.
- [ ] Build/lint/test pass; performance checked on real production-like views, local imagery uses `next/image`/static imports where appropriate with responsive sizing, likely-LCP hero loading follows installed guidance, and there are no heavy avoidable third-party scripts. Review Core Web Vitals after real traffic.
- [ ] No `output: 'export'` or static-only deployment mode is configured. The deployed server runtime supports the order Route Handler; Vercel remains proposed until RCI confirms hosting.
- [ ] Legacy URL mapping from real audit, redirects and canonical/domain verified; confirm Search Console/analytics configuration/privacy and current WP backup/cutover plan.
- [ ] RCI + client sign-off on content, brand assets, actual product imagery, functional ordering, policies, domain/host. Document outstanding future enhancements. 
