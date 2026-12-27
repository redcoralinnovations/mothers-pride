# SEO, AEO and AI search readiness — build in from day one
AEO (Answer Engine Optimization) is the practice of making reliable site content easy to understand, retrieve, summarize and cite in answer-driven systems. SEO (Search Engine Optimization) provides the discovery and indexing foundation. GEO is another term used for visibility in generative search. These are complementary; do not create duplicate AI-targeted pages or use keyword spam. No special markup, submission, or optimization guarantees selection by an AI system. Google's guidance for AI search features emphasizes normal SEO fundamentals, useful trustworthy content and indexable pages. The design should support this without adding visual clutter.

## 1. Information architecture and technical baseline
- [ ] Unique indexable public routes for Home, Products, each approved product, About, Health & Benefits, Contact and relevant informational/policy content.
- [ ] Every public App Router page is statically generated as a Server Component by default, with meaningful route-specific H1, description, product details, links and metadata in initial HTML. Use narrow Client Components only for interactive controls/browser APIs; no loading-only app shell, client-fetched core copy or hidden chatbot-only product copy. Confirm intended public routes are static/prerendered in `next build` output and test built/deployed responses directly.
- [ ] Semantic header/nav/main/section/footer; one meaningful page H1, logical H2/H3 sections; real crawlable anchors and descriptive link text. DOM order follows meaningful reading order on mobile too. Accordions accessible and real text available in HTML; no SEO copy hidden solely to boost keywords.
- [ ] Use Next.js `metadata` exports for fixed pages and `generateMetadata` for catalogue-driven routes; both remain in Server Components. Set the approved production origin as `metadataBase`. Provide unique helpful titles/descriptions, absolute HTTPS canonicals through `alternates.canonical`, and accurate Open Graph/social metadata. Avoid template duplicates and accidental noindex of public pages.
- [ ] Generate `src/app/sitemap.ts` and `src/app/robots.ts` with typed `MetadataRoute` conventions. Production sitemap.xml lists only canonical indexable pages, including every approved catalogue slug; robots.txt deliberately permits useful public search crawling. Protect staging from indexing through verified deployment controls. Exclude order/confirmation endpoints and pages from indexing. Don't accidentally block crawler access to a noindex instruction. Private data must never be published.
- [ ] Cache Components remain disabled as confirmed in `next.config.ts`. Implement `src/app/products/[slug]/page.tsx` from the local JSON catalogue with `generateStaticParams` returning every approved product slug at build time, export `dynamicParams = false`, and preserve `notFound()` handling for missing catalogue entries.
- [ ] Use `src/app/not-found.tsx` for the custom not-found UI; do not create a standalone `/404` route. Verify unknown product slugs, unmatched URLs and removed nonexistent legacy pages return an actual HTTP 404 response, not only a not-found message or noindex metadata. Avoid redirect chains and soft 404s; test before and after launch.
- [ ] Confirm primary site domain, www/HTTPS handling, canonical rebrand, analytics/Search Console ownership, migration plan; update citations and links after cutover.

## 2. Content that answers real questions
- [ ] Above fold: what brand offers, who it serves, why it is useful and how to browse/order, using factual concise copy. Clear H1 and short supporting description. No need to crowd hero with keywords.
- [ ] Catalogue: descriptive H1 and one natural intro, real product names/categories, text links to each detail page.
- [ ] Product detail: answer early "What is it?" and "What size/price is available?" when verified; useful question-based subheadings/sections below for ingredients, use/preparation, storage, allergy information, delivery/order process. Answer first in one or two clear sentences, expand only as needed. Avoid boilerplate repetitive FAQs and use real buyer questions.
- [ ] Product content consistent across catalogue, page, order data, pack label and structured data. Write factual plain-language descriptions and explicit units. Do not derive ingredients, suitability or age restrictions from AI photo text; consult actual approved labels. Bath powder is personal care, not food.
- [ ] Health & Benefits: clear educational explanations of millets, verified factual statements with reputable sources and review/update date when useful. Avoid unsupported treatment/prevention/medical/weight loss claims, invented studies, miracle claims, fake testimonials and fake credentials. Verify product-specific claims against client-approved information. Don't reuse unverified claims from old site.
- [ ] About/Contact: consistent brand name (Mother's Pride, formerly Mother's Millets, if approved), business entity, contact, location/service area, founder and history as verified. Establish genuine trust; verified certifications only.
- [ ] Add genuine reviews only when received and approved. Provide clear author/source/last reviewed context for educational content where appropriate; transparent first-party product data and contact information improve credibility.
- [ ] Helpful internal links among related products, health guide, about, contact and order. Avoid spammy link text. Don't add extra FAQ sections to every page for SEO alone; preserve premium spacious design.

## 3. Structured data (JSON-LD)
Use appropriate schema.org types only when applicable and accurately reflected in visible content.
- Organization and WebSite: verified name, official URL, logo, public contact info, verified sameAs/profile links.
- Product on individual product pages: correct name, image, description, brand, identifiers only if given; Offer/price/currency/availability only where verified and applicable to the actual ordering model. No invented ratings, reviews, stock, shipping/return policy, GTIN, nutritional data or price. If only enquiry, omit unsupported commercial fields rather than claiming rich-result eligibility.
- BreadcrumbList on relevant pages matching visible navigation.
- FAQPage is optional only for genuinely visible and eligible content; don't expect Google FAQ rich results for this food brand. Clear readable question/answer content is more valuable than unnecessary markup.
- Validate rendered markup with Schema.org validator / Google Rich Results Test where applicable. Passing validation does not guarantee rich results.
- Render JSON-LD from Server Components using the same verified source as visible content and metadata. Safely serialize data embedded in script markup; do not treat structured data as a substitute for visible semantic HTML.

## 4. Performance, accessibility, visuals
- [ ] Use `next/image` and static imports from the preserved `src/assets/` hierarchy where appropriate. Supply accurate `sizes`; use inferred or explicit dimensions/aspect ratio to avoid layout shift. Hero is likely LCP: follow the installed Next.js Image guidance to load it eagerly/with appropriate fetch priority and correct sizing; below-fold assets lazy load. Avoid massive mockup imagery in production.
- [ ] Product images show real pack where possible, accurately described alt; purely decorative leaves alt="" and hidden from assistive tech as appropriate. No keyword-loaded alt or text baked into images.
- [ ] Minimize blocking JS/CSS/fonts and third-party embeds. Prefer local optimized assets, limited weight fonts, sensible caching/compression, no unnecessary carousels or autoplay. Test mobile with throttled networks.
- [ ] Responsive, accessible controls and forms with semantic labels, keyboard focus, contrast, focus management, reduced motion. Target WCAG 2.2 AA for site UI. 
- [ ] Performance targets (diagnostic, not guaranteed): good Core Web Vitals at 75th percentile LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, measured with real data when available. Audit using Lighthouse/PageSpeed Insights and Search Console after launch; fix issues found before go-live where practical.

## 5. AI/answer search discovery and monitoring
- [ ] Keep meaningful text and facts accessible to permitted search crawlers, with indexable pages, canonical consistency and clear headings. The core practices above are the AEO approach.
- [ ] Review robots/crawler policy deliberately with RCI/client (including OAI-SearchBot if wanting ChatGPT search discovery); do not automatically permit training bots or disregard site owner policy. Search-oriented access and model training have different purposes.
- [ ] Do not introduce llms.txt, artificial AI Q&A, hidden content or special schema as mandatory optimization; no proven requirement for Google AI features. Consider only if supported and justified.
- [ ] Register verified production domain in Google Search Console and, if useful, Bing Webmaster Tools. Submit sitemap, check coverage/redirects and actual search queries; monitor referral/analytics with privacy protection. Request indexing for changed pages when appropriate. Review content over time; answer-engine visibility is not guaranteed.
- [ ] SEO/AEO are built in together, not an add-on redesign. Ongoing validation, measurement and content maintenance will still be needed after launch.

## Primary documentation
- Google AI optimization guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google site moves with URL changes: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Structured data documentation: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Schema.org: https://schema.org/
