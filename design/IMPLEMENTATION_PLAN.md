# Implementation plan
## 1. Architecture and scope
The finalized stack is Next.js 16.5.3 with App Router, React, TypeScript, Tailwind CSS/custom CSS, Turbopack, Node.js 22.24.0 and npm. Use the existing scaffold, shared components and a small local product JSON source maintained by RCI (not a client-managed CMS). Vercel is the proposed host; final deployment and environment configuration remain subject to RCI approval.

Use App Router pages and layouts as Server Components by default. Statically generate every public route so its initial response contains meaningful route-specific headings, copy, links, product facts and metadata without depending on browser-side data loading. Keep `'use client'` boundaries narrow and limited to interactivity or browser APIs: mobile navigation, variant/quantity controls, cart Context, localStorage persistence, drawer focus management, order form state and similar controls. Render the cart provider as deep as practical in a Server Component layout and pass only serializable data into Client Components. Do not make the root layout or whole page tree client-rendered.

Proposed components (names flexible): SiteHeader, MobileNav, SiteFooter, Container, Section, PrimaryButton, ProductCard, ProductGrid, ProductGallery, VariantPicker, QuantityControl, OrderDrawer, OrderSummary, OrderForm, Breadcrumbs, accessible Accordion and CartProvider. Share styles, data and logic. Use React Context with a reducer for cart state; no large state library just for cart. Keep reusable sections separate from business logic. Configure the public site URL/name/contact/WhatsApp details and server-only email service secrets appropriately; only public details may enter the client bundle.

Cache Components are disabled, as confirmed by `next.config.ts`; this is the fixed architecture for the approved implementation. Do not enable them as part of the phased work.

Do not configure `output: 'export'` or any static-only export mode. The public UI should use SSG, but secure email submission requires a deployed server-side POST Route Handler. Preserve true 404 behavior. No database, CMS, payment gateway, customer accounts, admin panel or inventory system is in scope.

## 2. Routes
Proposed canonical paths, confirm legacy migration and route names before publishing:
| Route | Public/indexable? |
|---|---|
| / | yes |
| /products | yes |
| /products/[slug] | yes, for every approved product |
| /about | yes |
| /health-benefits | yes |
| /contact | yes |
| /#testimonials | section on home, not a duplicate standalone page |
| /order | operational, noindex |
| /order/confirmation | operational, noindex; actual success only |
| /privacy | policy as approved |
| /order-policy | delivery, cancellation, returns as approved |
Cart is a drawer not a separate indexed page. Site provides publicly accessible navigation even before JS. Audit existing indexed WordPress URLs, routes and anchors against final site. Never redirect every removed product page to the homepage. URL conventions, domain and canonical configuration must be decided in development.

Implement `src/app/products/[slug]/page.tsx` from the local JSON catalogue. Its `generateStaticParams` must return every approved catalogue slug at build time and it must export `dynamicParams = false`. Preserve an explicit `notFound()` guard when a requested catalogue entry is missing. Generate product-specific metadata from the same catalogue source so visible content, canonical URL and structured data stay consistent.

Implement the custom not-found UI with the root App Router convention `src/app/not-found.tsx`, which remains a Server Component by default. Do not create a page or route at `/404`. Use the same not-found UI for unknown product slugs and unmatched URLs, and verify the production-like response status is HTTP 404 rather than relying only on the rendered message or noindex metadata.

## 3. Rendering, metadata and media
- Keep public routes free from request-time APIs and uncached runtime dependencies that would opt them out of static generation. Confirm the `next build` route table marks all intended public routes and metadata files as static/prerendered, and inspect built/deployed HTML rather than assuming hydration makes content crawlable.
- Use typed Next.js `metadata` exports for fixed routes and `generateMetadata` for catalogue-driven product routes. Configure `metadataBase` from the approved production origin and emit each route's absolute canonical through `alternates.canonical`, plus accurate Open Graph/social fields.
- Implement `src/app/sitemap.ts` and `src/app/robots.ts` using `MetadataRoute` conventions. Include only canonical indexable public routes in the sitemap; allow production public crawling deliberately and keep operational/order confirmation routes out of the index. Staging indexing controls depend on the deployment environment and must be verified.
- Add JSON-LD only for schema types supported by verified visible content: Organization/WebSite, Product where applicable, BreadcrumbList and genuinely eligible FAQ content. Serialize safely and validate rendered output with Schema.org/Google tools. Never invent ratings, offers, identifiers, availability, certifications or claims.
- Use semantic HTML and real Next.js links for crawlable navigation. Keep one meaningful H1 and a logical heading hierarchy per page.
- Use `next/image` with static imports for local content imagery in the preserved `src/assets/` hierarchy where practical. Let imports provide intrinsic dimensions, set responsive `sizes`, preserve aspect ratios and avoid layout shift. Treat the hero as likely LCP and follow the installed Next.js image guidance for eager/high-priority loading; lazy-load below-fold images. Keep decorative imagery silent to assistive technology.

## 4. Data and cart
The supplied `product-data-draft.json` is a template, not a live catalogue. Use stable product IDs, slugs and variant IDs, human-readable name, category, factual description, replaceable image path/key, descriptive alt, variants with weight and integer paise prices. Resolve catalogue image keys through a typed asset registry that statically imports the matching files from `src/assets/`; do not build unrestricted dynamic import paths from JSON. Preview historical prices may be displayed only as demo data in nonpublic preview; all production values require business verification. Allow optional ingredient, nutrition, preparation/use, storage, allergen and FAQ content. Omit nonverified claims rather than fill fields. Out-of-stock only if actual status provided. Validate catalogue IDs, slugs, image keys, variants and numeric price fields in builds; no production orders for unapproved variants. Current source includes four food products and one personal-care product.

Cart stores only product ID, variant ID, quantity. Derive price from catalogue, don't trust client-supplied price. Merge identical variants; allow independently selected sizes. Update, remove, reset, show quantity count and subtotal using integer arithmetic / INR formatting. Persist cart only if appropriate in localStorage; sanitize schema and gracefully recover from corrupt entries, removed products, disabled variants and price changes. Do not persist name, phone, address or messages in localStorage. Maintain the same cart across pages. Define limits based on business need and enforce both client/server. Accessible status announcement for updates; prevent double clicks/duplicate increments from unintended events.

## 5. Order request workflow
Ordering is request-based. Preserve existing behavior equivalent to WordPress Bit Form sending brand an order email, plus WhatsApp ordering.
- **Email-based order request:** submit selected variant IDs/quantities and customer information over HTTPS to a server-side App Router POST Route Handler such as `src/app/api/orders/route.ts`. POST handlers are request-time server code and must not be treated as a static API or placed in a static export. The handler validates the full schema, allowed products/variants/quantities and verified current price; recalculates the subtotal from the server-readable catalogue; sanitizes text; enforces body and field length limits, rate limiting, honeypot or approved anti-spam; and protects against injection. Implement explicit safe errors, retry and duplicate protection; never store a secret, provider API key or mail password in Client Components or `NEXT_PUBLIC_` variables. Order email includes accurate selections and customer-provided delivery/contact details; use only an appropriate verified recipient/sender and safe reply-to. Configure service/recipient in the server environment, not hard-coded private values. Do not expose detailed stack traces or log sensitive personal information. Validate integration end-to-end with a test recipient before launch, and only show success when the Route Handler confirms request submission; avoid promising delivery or acceptance. Provide clear status and recovery if the request fails. Show the client-approved consent/privacy notice at collection; no analytics event includes personal data. No actual payment, admin/order database or user account is introduced.
- **WhatsApp:** format readable message from cart/selection including product, size, quantity and confirmed prices/subtotal, delivery note if relevant. Use verified international phone digits and URL-encoded message; a generic enquiry option may open a simple text when cart empty. User reviews/sends in WhatsApp. No mandatory long order form to use this path. Avoid embedding personal address or phone in URLs by default. Handle unavailable WhatsApp or unconfigured phone gracefully; never claim it was sent merely on click. Test mobile and desktop.
- Business confirms delivery fee, delivery areas, accepted order fields, tax display, return policy, WhatsApp number, email recipient, price validity and process. Cart can demo before confirmation using preview data, but do not enable public submission until validated. No full-commerce features or fake payment/stock.

Contact form if explicitly approved: separate endpoint or reuse well-separated validation; keep static contact details otherwise. 
## 6. Build phases / Copilot follow-up instructions
Start with the master prompt and review plan. Work one phase at a time, use source control commits, keep existing functionality intact. 
| Phase | Work | Gate before continuing |
|---|---|---|
| 1 | Server Component app shell, tokens, fonts, header/footer, homepage, responsive views, Next.js Image integration | Preview 1440/1280 and 390/360; compare to original Version 2. Verify statically generated initial route HTML, typography, hero botanical layout and photo blending; approve design baseline |
| 2 | JSON data, product catalogue, `generateStaticParams` detail routes with `dynamicParams = false`, shared cards and gallery, spaced product detail sections | Confirm all catalogue routes are statically generated, missing entries call `notFound()`, unknown slugs return HTTP 404, no overcrowding, stable asset replacement, product page HTML/metadata and accessible responsive controls |
| 3 | Narrow Client Component cart/drawer/form islands, localStorage persistence, preview-safe WhatsApp and server Route Handler email integration | Test variant/quantity, empty state, navigation persistence, keyboard/focus, mobile, server validation/error handling, test email, no payments or exposed secrets |
| 4 | About, health/benefits, contact, policy, verified trust/social content | Review content for accuracy and visual consistency; no fabricated facts |
| 5 | Launch QA, verify site links/prerender, structured data, performance, a11y, migration/redirects, deployment | Acceptance checklist, verified content and order service, client approval before domain cutover |

Suggested follow-up instruction for each phase: "Implement Phase N in design/IMPLEMENTATION_PLAN.md. Maintain the approved Version 2 design/tokens; do not redesign previously approved screens. Follow the relevant SEO/AEO and acceptance checks. Show changed files, test results, desktop/mobile previews, and any deviations or pending confirmations. Stop for my review."

## 7. Verification
Use the project's npm build/lint/test tools. Add meaningful unit tests for cart/data/WhatsApp text and Route Handler validation. Test form success/failure using a staging recipient, not customer deliveries. Browser-check layout at 320, 360, 390, 768, 1024, 1280 and 1440px; keyboard navigation, focus states, reduced motion, contrast, no horizontal overflow and the actual order flow. Check the `next build` route table and public initial HTML via view source/curl; verify `generateStaticParams` output, `dynamicParams = false`, `notFound()` handling, the `src/app/not-found.tsx` UI, and actual HTTP 404 status responses for unknown product slugs and unmatched URLs. Verify sitemap/robots, canonical/metadata and JSON-LD. Test no JS for core content/navigation. Confirm Cache Components remain disabled, no static-export configuration is present, and the deployed POST Route Handler responds securely. Run Lighthouse for diagnostics on production-like builds and validate performance with field data after launch. Deployment choice, migration plan, email provider and content approval stay with RCI/client and development thread.
