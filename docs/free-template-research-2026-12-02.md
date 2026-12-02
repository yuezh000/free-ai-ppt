# Free template research — 2026-12-02

Research used the isolated worktree created from `37c1acf530740ed9f9b6a6f220d130702e2cd26f`. Its initial Git status was clean. The main checkout was not inspected or modified. The linked Vercel project access check passed in remote Docker with a read-only external credential mount before research began.

## Selected original templates

| FreeAIPPT template | Category | Opened public reference | Abstract signals only | Independent visual system |
| --- | --- | --- | --- | --- |
| Furniture Rental Startup Pitch Deck | Startup Pitch Deck | [Beige Minimalist Furniture Strategy Deck Company Presentation (Canva)](https://din-studio.com/product/beige-minimalist-furniture-strategy-deck-company-presentation-canva/) | Restrained warm palette, simple hierarchy and furniture-business context. The page explicitly offers editable access through a free Canva account. | Slate and terracotta modular joinery, offset native rails, seat blocks and inventory tabs. Original rental-cycle narrative follows delivery, return condition, refurbishment economics and pilot gates. |
| Rainfall Turbidity Thesis Defense | Thesis Defense | [Water Thesis Presentation](https://slidesgo.com/theme/water-thesis) | Cool color family, academic tone and a clear evidence beat. The page explicitly labels the template free and offers PowerPoint, Google Slides and Canva. | Paired-sample register with blue station markers and independent horizontal comparison strips. Original narrative distinguishes matched sampling, illustrative evidence, interpretation and causal limits. |

Both detail pages were opened on 2026-12-02. Neither selected URL appears in earlier research records. Slugs, names, search intents and motifs were screened against the existing catalog. The research deck differs from the existing water-cycle lesson and water-reuse startup pitch: it uses no reservoir, gauge or cycle motif. The furniture deck does not reuse the existing rental-fleet story or its wheel motif.

## Categories skipped after candidate screening

At most one template per category is permitted; no category quota was imposed. These are decisions about the candidates screened today, not claims that no other suitable templates exist.

| Category | Candidate / research URL | Reason not selected |
| --- | --- | --- |
| Business Plan | [Electric Bike Brand Business Plan](https://slidesgo.com/theme/electric-bike-brand-business-plan) | Already used on November 30 for the rental-fleet plan. |
| Company Profile | [Logistics Company Profile](https://slidesgo.com/theme/logistics-company-profile) | The service/network direction overlaps the existing logistics-network company profile. |
| Marketing Plan | [Art Museum Marketing Plan](https://slidesgo.com/theme/art-museum-marketing-plan) | Exact reference already used on October 19. |
| Project Proposal | [Minimalist Project Proposal](https://slidesgo.com/theme/minimalist-project-proposal) | Exact reference already used on November 30. |
| Sales Report | [Sales Pipeline Review](https://insyncr.com/templates/sales-pipeline-review-template) | Exact reference already used on December 1. |
| Lesson Plan | [Science Subject for Middle School — 8th Grade: Electricity and Magnetism](https://slidesgo.com/theme/science-subject-for-middle-school-8th-grade-electricity-and-magnetism) | The opened detail page labels this a premium template, despite general free-template search results. Other search results were complete teaching materials rather than the selected reusable template direction. |
| Clinical Case | [Elegant and Clean Case Report](https://slidesgo.com/theme/elegant-and-clean-case-report) | Free but generic case-report intent and minimal blue/gray hierarchy do not add a sufficiently distinct direction to the existing case, referral and handoff decks. |
| AI & Technology | [Quantum Computing Major for College](https://slidesgo.com/theme/quantum-computing-major-for-college) | Exact reference already used on October 21. |
| Creative Portfolio | [Ceramics Portfolio](https://slidesgo.com/theme/ceramics-portfolio) | Exact reference already used on September 11. |
| Product Roadmap | [Accessibility Roadmap](https://www.ideaplan.io/roadmap-templates/accessibility-roadmap-powerpoint), [Product roadmap](https://slidesgratis.org/template/product-roadmap/) | Accessibility intent already exists; the alternative generic quarterly roadmap offers insufficient distinction from the current release and dependency catalog. |

A generic [Startup pitch deck](https://slidesgratis.org/template/startup-pitch-deck/) was also opened and rejected in favor of the more focused furniture-service reference.

## Originality and asset boundary

Both decks start from blank 16:9 canvases, contain exactly eight slides, and use PptxGenJS native editable shapes and text with Liberation Sans, a system font included in the rendering environment. All copy and values are independently authored. Every sample value carries an asterisk, and every slide footer identifies illustrative values and the fictional example. Slide numbering is structural, not sample data. The research dataset is fictional and supports no real environmental or safety claim.

No source PPTX, POTX, Google Slides file, source preview, screenshot, image, font file, icon, illustration, chart, table, decoration, wording, data, exact composition or page sequence was downloaded or incorporated. Source pages were consulted only for abstract signals. These FreeAIPPT files are not modified, licensed or derivative versions of the references.

## Validation and publication

Generation and asset validation passed: two new PPTX files, exactly eight editable 16:9 slides per file, no embedded media files, and sixteen non-empty JPG previews. Catalog totals are 189 PPTX and 1,512 JPG.

Visual review covered every slide of both decks, including both covers and content pages 3 and 6. Text, contrast, alignment, page numbering and composition passed. The decks use distinct chair-joinery and paired-sampling systems.

The full mocked Playwright suite passed: 138/138 tests, including authentication, task submission, trial registration, administrator UI, category counts, gallery and PPTX download, localized navigation and sitemap assertions. UI tags passed: 43 buttons across 33 TSX files. An interrupted SSH session initially left a UI process running; overlapping attempts were stopped, the generated cache was cleared, and the complete clean run passed.

The initial source lint, type check and Next production build passed. The clean UI run regenerated `next-env.d.ts`, producing a root-level lint error on the generated reference during the next build attempt. The remote input was restored from the unchanged tracked worktree stub before repeating the final checks. No application or lint-rule change was used to suppress the error.

Final validation passed:

- Source lint: zero errors; one existing unused-variable warning in the September 28 generator.
- TypeScript: `tsc --noEmit` passed.
- Full Next production build and Vercel production build: passed, 1,671 static pages.
- Localized SEO: 1,449 localized pages, 1,323 localized template details, and 207 reciprocal English pages checked.
- Full UI suite: 138 passed; no skipped tests.
- Asset archive and count checks: passed; 189 PPTX and 1,512 JPG in the catalog.
- Originality and visual review: passed for both decks and all sixteen slides.
- `git diff --check`: passed.
- Remote build inputs: SHA-256 matched all 35 changed code and asset files against the isolated worktree.
- Homepage sample remains bounded at three templates.

The Vercel pull reports that WAITLIST is a non-exportable secret. The static frontend does not consume it; no environment variable or backend behavior was changed. Production verification passed on 2026-12-02:

- Deployment: <https://freeppt-b2tj8svft-yuezh000s-projects.vercel.app>, `dpl_95yypBChLgFopmH2PtS8AQED7vDc`, READY in the existing project.
- Existing production alias: <https://freeaippt.space>.
- Live furniture deck: <https://freeaippt.space/templates/furniture-rental-startup-pitch>.
- Live water research deck: <https://freeaippt.space/templates/rainfall-turbidity-thesis-defense>.
- HTTP 200 for the catalog, both selected category pages, both new details in all eight locales, both PPTX files and all sixteen preview images.
- Both PPTX files and all sixteen JPG files matched the reviewed build byte-for-byte by SHA-256.
- CreativeWork, BreadcrumbList, FAQPage, font metadata, download links and template selection parameters were checked on every new localized detail route.
- <https://freeaippt.space/sitemap.xml> contains exactly 1,657 unique URLs and includes both new details and their category routes in all eight locales.

The normal CLI inspect path attempted an unsupported user lookup for the scoped token. Explicit CLI scope and a temporary currentTeam configuration did not resolve it. Verification and alias assignment instead used the supported `api` subcommand through `scripts/vercel-ci.sh`, passing the existing project teamId directly in the endpoint query. The token remained in its external read-only mount. No interactive login, credential copy, project ownership, environment setting or domain ownership change occurred. See the [Vercel API CLI documentation](https://vercel.com/docs/cli/api).

All selected-template scope and required validation gates passed. The ten category exclusions above are deliberate research decisions permitted by the workflow. Git publication follows production verification, using a normal fast-forward push only; the exact commit is reported in the run's final response.
