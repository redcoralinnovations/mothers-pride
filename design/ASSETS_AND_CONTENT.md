# Asset and content register
## 1. How to use the assets
The `src/assets/` paths below are relative to the repository root. Preserve this structure and use stable filenames so RCI can replace photos later without rewriting layouts or routes. Import local content images statically from `src/assets/` and render them with `next/image` where appropriate; do not move them to `public/` merely to use URL strings. Static imports let Next.js infer intrinsic dimensions and help prevent layout shift. Runtime images are WebP; supplied original WebP logo and Health Mix photograph are copied unchanged. Generated PNG assets have been encoded to WebP, without redesigning them. Product cards/gallery use consistent neutral backgrounds, contained sizing, measured whitespace and original pack aspect ratio. Provide responsive `sizes`; do not crop away important labels or stretch packages. Treat the hero as likely LCP and load it according to the installed Next.js Image guidance while preserving its careful responsive crop and prominent real product carton. Don't import design references as runtime assets or publish the reference directory.

| Runtime asset | Status and intended use |
|---|---|
| src/assets/branding/pride-logo.webp | Client-supplied earlier logo selected in design discussion; retain. Do not use later alternate logo. |
| src/assets/hero/health-mix-hero.webp | Provisional photographic-style hero composition using actual Health Mix image as reference; use on hero, not as proof of label content. Client review before launch. |
| src/assets/botanical/olive-leaf-stems.webp | Transparent decorative botanical asset; use at left margin to approximate original Version 2 motif, retain airy layout. Decorative, no meaningful alt. |
| src/assets/products/health-mix.webp | Actual client product photograph, angled blue/yellow Health Mix carton. Preferred authentic product image, unchanged. |
| src/assets/products/sprouted-ragi-powder.webp | AI-enhanced recreation based on existing low-resolution pouch photograph; not exact label artwork. Provisional. |
| src/assets/products/dried-banana-powder.webp | AI-enhanced recreation based on existing pouch photograph; not exact label artwork. Provisional. |
| src/assets/products/herbs-bath-powder.webp | AI-enhanced recreation of existing pale green jar photograph; not exact label artwork. Provisional. |
| src/assets/products/avarampoo-tea-powder.webp | AI-enhanced recreation based on existing tea jar photograph; not exact label artwork. Provisional. |

The five pack images are consistent for layout testing, but only primary Health Mix is guaranteed to be the supplied original photo (not a generated substitute). Generated images cannot guarantee faithful text, contents, label or exact packaging. In production prefer actual client photographs; if enhancement is approved, verify pack design and claims, avoid misleading imagery, label as illustrative if necessary, and never present generated packaging as verified proof. The brand is now Mother's Pride but real photos may still show Mother's Millets packaging. Display genuine packaging unchanged until it is actually updated. Don't overwrite original low-res photos with recreations. Maintain stable product IDs, filenames and aspect ratios; later replace images, regenerate responsive versions and check alt text/clips. Use a neutral fallback when an image is unavailable; do not create more synthetic packages automatically.

### Original photographs (design/source-photos/)
- `health-mix-alternate.webp`: second supplied Health Mix view. Packaging graphics/age-related text differ from primary photo; do **not** assume this is merely another angle of the exact same packaging. Verify with client before using as gallery photo or publishing label/age text. 
- `sprouted-ragi-powder.webp`, `dried-banana-powder.webp`, `herbs-bath-powder.webp`, `avarampoo-tea-powder.webp`: low-resolution originals from current site/user. Keep for comparison and provenance, or use the actual original rather than a misleading recreation if client approval isn't obtained. Source images are not generated.
- Request fresh original photographs: consistent neutral backdrop, diffuse natural light, straight-on and 3/4 angles plus accurate readable back/side label. High-res images of all actual pack sizes if different, real ingredients and serving shots, genuine founder/team/production pictures, social photos, official horizontal logo lockup if available.

### Design references
The original Version 2 `references/master-version-2.webp` is the master. The remaining full-page desktop and five mobile mockups are supporting material. Any typography, copy, price, product arrangement, old logo, images, botanical details or decorative differences must resolve to the written specification and master, not a new theme. Do not reuse provisional mockup portraits. Product-details mockups intentionally overridden with more spacing. Use images in references for review only.

## 2. Data sources and proposed product list
Current/legacy WordPress site: https://mothersmillets.com/ . A retrieved cached page (not a guaranteed current listing) provided the following product assortment and prices. Use only for internal preview; confirm names, weight, variants, prices, availability and order details against client records before launch. Values are explicitly historical/unverified; they are not a price quote or verified current listing.
| Proposed product | Legacy observed pack and INR price |
|---|---|
| Health Mix | 500 g ₹250; 1 kg ₹474 |
| Sprouted Ragi Powder | 500 g ₹390 |
| Banana Powder | 500 g ₹450 |
| 25 Herbs Bath Powder (personal care) | 200 g ₹250 |
| Avarampoo Tea Powder | 140 g ₹150 |

The draft JSON uses proposed stable IDs/slugs and historical prices separately from null (unapproved) live prices, and orderable=false. Match final official labels including spelling. Do not infer exact ingredients, nutrition, allergens, age suitability, usage or shelf life from model-generated artwork or previous mockups. The two Health Mix photos even show differing age-related information; obtain the current label and approved wording. Existing site contains health and other marketing claims that require verification, not automatic republication. Founder heading on old site also requires confirmation; no invented background, facts, or fabricated testimonials. 
## 3. Client approval checklist (before publication)
- [ ] Final logotype, official brand/trading name, legal entity, site domain and public contact/social profiles.
- [ ] All actual product photos/labels (front, back, sides; each size if necessary), approved names/descriptions.
- [ ] Confirm sizes, INR prices, tax/delivery treatment, availability, order limits, ordering terms, delivery areas and methods.
- [ ] Food product ingredient/allergen list, nutrition values with correct units, preparation, storage, age suitability only if explicitly appropriate/documented, required license verification, permitted claims; appropriate usage/precautions for personal care product.
- [ ] Real brand story, founder identity/photo and permission to publish, verified reviews/permissions and any social posts/photography.
- [ ] Public customer support details, verified WhatsApp international number, approved email destination and mail service, contact form decision, privacy/ordering/delivery/return policy.
- [ ] Final legal and quality review of marketing copy; do not publish unsupported certifications, disease claims, or unverified health advice.
- [ ] Verify every product and checkout request before enabling orders.
