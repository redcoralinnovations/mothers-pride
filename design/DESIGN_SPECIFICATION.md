# Visual design specification
## 1. Brand and design intent
Mother's Pride is a traditional food and wellness-products brand. Core visual direction: natural and premium, approachable for families, thoughtfully photographed, spacious and editorial. Brand pink ties to the approved logo, while ivory, oat and olive ground the palette. Reference quality: professionally designed independent food brand, not a standard theme. Do not replicate the layout of other brands; our own Version 2 is authoritative.

### Reference priority
1. `references/master-version-2.webp` is the fixed baseline. Its header, hero, left-side botanical motif, benefits strip and product showcase are the design direction.
2. `references/homepage-full.png` informs lower homepage sections only. Do not take a reimagined hero design from it.
3. `references/product-catalogue.png`, `product-details.png`, `order-drawer.png`, `order-submission.png`, `about-us.png`, `health-benefits.png`, `contact-us.png` inform their respective layouts. Written specification takes precedence wherever details conflict.
4. `references/mobile/` visualizes the same experience at small widths. It is not a separate theme. Adapt gracefully between sizes.
5. Treat lettering, exact product packs, prices, promotional claims, photos, people and minor decorative details in mockups as illustrative unless independently confirmed.

## 2. Shared design system
Recommended starting tokens, calibrated during the first live preview (not sampled/guaranteed exact values):
| Token | Starting value | Role |
|---|---|---|
| canvas | #FAF7F0 | warm ivory background |
| surface | #FFFFFF | clean photo/form surface |
| oat | #EFE5D5 | warm secondary block |
| blush | #FBE7EB | restrained accent block |
| text | #191919 | headings and body |
| muted | #526344 | olive, secondary accents |
| brand | #E92359 | pink brand emphasis |
| action | #C71949 | darker pink for white-text CTA contrast |
| border | #E4DACE | warm subtle borders |

Use actual logo without distortion; handle its square artwork and whitespace with a CSS frame. If a clean horizontal official lockup is provided later, replace it; do not fabricate an official logo. Primary color is pink, not muted green. White-on-pink button colors must pass contrast; refine accessible tokens if needed, don't wash out the entire identity.

Typography: suggested Manrope for confident display headings and DM Sans for body (or existing appropriate equivalents if approved). Match bold contemporary reference lettering, not generic oversized script. Use licensed/self-hosted fonts where practical, sensible system fallback, limited weights. Desktop H1 roughly 52–66px fluid, H2 32–42px, body 16–18px; smaller screens H1 34–42px, H2 26–32px. Use actual text with comfortable line length and line-height. Do not force line breaks at awkward widths.

Layout: centered approximately 1280–1320px max content, responsive gutters ~20–48px, spacing scale 4/8/12/16/24/32/48/64/80/96px; editorial section padding approximately 56–96px desktop, 36–64px mobile. Distribute whitespace intentionally, avoid excessive feature-card borders. Buttons and product surfaces have modest radius, soft borders, restrained shadows, tactile hover and visible keyboard focus. Icons use one consistent outline set; decorative art uses supplied asset rather than many unrelated illustrations. Photos natural in color, realistic and not over-processed. Preserve the supplied `src/assets/` hierarchy; use Next.js Image with static imports for local content imagery where appropriate, responsive sizing and stable aspect ratios. This is an implementation optimization, not permission to alter crops, artwork or the approved composition.

Use CSS breakpoints based on content (roughly 640, 768, 1024, 1280px); flexible grid and fluid text, not fixed mockup coordinates. Shared tokens across all pages. No horizontal overflow at 320px. Touch targets preferably at least 44px; reduced motion supported. Use clear link/active states and visible form errors.

## 3. Master homepage
### Header
Warm ivory surface, left brand logo; compact horizontal nav including Home, Products (accessible submenu only if useful), About Us, Health & Benefits, Testimonials, Contact. Right WhatsApp, cart/order count, prominent pink Order Now. Match the master spacing and proportions; do not let logo whitespace make header too tall. Sticky header optional if not obstructive; mobile hamburger and accessible order access, no cramped horizontal nav. Cart button opens drawer.
### Hero
A single split hero on ivory rather than a carousel. Left side: restrained "TRADITIONAL GOODNESS" eyebrow, H1 **Wholesome Nutrition for Your Family**, with the pink emphasis on the final phrase as in Version 2 and organic pink underline. Left supporting text should immediately explain real millet-based and traditional products, subject to client review. Two CTAs: solid pink Explore Products and outlined Order on WhatsApp. Keep original Version 2 botanical leaves along the far left edge, the delicate curved pink accent, and negative space around copy. Right side: warm realistic Health Mix hero image `../src/assets/hero/health-mix-hero.webp` (repo path `src/assets/hero/health-mix-hero.webp`), cropped responsively without hiding main carton. It is a composite based on the actual carton; no redraw or invented labels. Use light CSS blending only as necessary to integrate photo into the warm canvas. Preserve useful text/photo boundaries and avoid hard boxed look. Botanical image is separate, decorative, with empty alt; retain composition as close to the reference as possible; final crop and text treatment judged against live rendering. Do not add text into image.
### Trust/benefits strip
Original slim row of pink outline icons and restrained dividers. Display only verified factual wording; concepts: natural ingredients, traditional recipes, wholesome nutrition, licensing. FSSAI wording/number requires client verification; if unavailable omit or use a genuinely supported alternative. Mobile wrap to two columns as space permits.
### Product showcase
Heading Our Products / Our Wholesome Product Range, brief description, pink accent as in original. Five product cards, balanced grid (five across when space permits, then three/two/one as width requires), actual images contained within consistent image areas on warm neutral surfaces. Soft blush shape and restrained leaves only where they match master. Show name, compact verified description, price/variant where verified, practical View Details and add controls. Avoid invented benefit badges. The card links to product detail route; add controls separate/nested interactive elements avoided.
### Lower homepage sections
Follow full homepage reference for editorial order and rhythm, while maintaining master style:
1. Why Millets / benefits: concise verified content, link to Health & Benefits.
2. Our Story: honest brand background, with original photography when available, link About Us.
3. Testimonials: real client-approved reviews only; hide if not ready.
4. Social/Instagram: optional brand-owned photos, simple image grid with link; omit until assets are approved, avoid heavy embeds.
5. Final order CTA: friendly summary and catalogue/WhatsApp actions.
6. Footer: logo, concise factual description, navigation, contact and social links, policy links, current copyright. No placeholder contact data or fake credentials.

Homepage order is designed for user intent and SEO: header → hero H1 → value/trust → catalogue → educational/story/support → CTA → footer. Section order is not by itself a ranking factor; content quality and accessible structure matter.

## 4. Product catalogue
Use the desktop/mobile catalogue references. Clear page H1, short meaningful intro, balanced product grid. Five items do not need complicated filtering, sorting or search (a simple category control only when useful). Keep each name, image, factual description, available sizes and price easy to scan. Use product cards shared with home. If variant choice is needed, prompt explicitly before add; never silently choose a different size. Provide distinct View Details and Add to Order. Product titles linked with actual hrefs. Consider category distinction food vs personal care without presenting herbal bath powder as edible. On mobile 2 columns if readable, 1 column at very narrow widths. No carousel required to see the full list.

## 5. Product detail — simplified approved layout
Use product-details mockups for tone only, not density. Main content:
- Compact breadcrumbs (Home / Products / Product name).
- Generous two-column area, image gallery left, information right. Main product image is authentic/approved; thumbnail only for the same confirmed package. Keep pack aspect ratio, don't crop or stretch. Mobile image first, then details.
- One prominent H1 name. Short, factual description with no unsupported medical claims. Price and available pack sizes (labels with unit); quantities plus/minus, one clear Add to Order action; optional WhatsApp for that selection. Show validation/added feedback. No false urgency, reviews, scores, shipping promises, or excessive top-area info.
- Below, whitespace and clear sections or accessible accordions: Product overview, Ingredients, Nutrition (verified label only), How to prepare/use, Storage & allergen info, FAQ if genuine. Visible/crawlable textual answers; use native details/summary or accessible equivalent. Hide unknown sections rather than generating facts. Personal care product uses directions/precautions rather than nutrition.
- Related products at bottom, simple grid, no overwhelming merchandising. Same shared components. Optional sticky mobile add area only if tested for non-obstruction and clear selection.
Keep the visual top area calmer than generated mockups; meaningful content and ordering should not compete.

## 6. Order summary drawer and submission
See visual references. Desktop right-side panel with overlay, mobile near/full width. Clearly named Your Order, close, items with image/name/size, unit price, quantity, remove, subtotal, empty state, Continue Browsing and ordering options. Keep total visible where possible without obscuring content. Keyboard accessible, focus trap, Escape close, return focus, prevent background scrolling. No extra product promotion in drawer.

Submission page: simple heading and explanation that users send an order request. Left form / right order summary on desktop, stacked on mobile. Fields with persistent labels and appropriate autocomplete; phone, name, delivery location/address and other fields only as required by business; optional email and message. Two distinct actions: submit order request to brand (email backend) and send order details via WhatsApp (can bypass web form, with user reviewing message). Clear no online payment, total may exclude delivery if it is not confirmed. Show real success/error and a reference only if actually returned by service. WhatsApp composer opening is not successful submission. No login or payment UI.

## 7. Content pages
About Us: brand H1, truthful founder/story, values and process only when verified, simple imagery and CTA. No invented founder photos.
Health & Benefits: H1 and brief answer-first introduction, sections about millets and usage, relevant products and concise verified FAQs. Educational rather than medical advice; credible sources and review dates where appropriate. Do not claim food prevents or treats disease. Link directly to relevant products. Keep visual rhythm airy rather than magazine-like overload.
Contact: contact details verified with client, ordering/help links, hours/location only verified. Contact form only if agreed; otherwise simple static contact and WhatsApp. Clean split layout, map only if relevant verified location and privacy/performance appropriate.
Policy pages: privacy and order/delivery/returns information as approved by client; link where necessary, no auto-generated legal commitments.
