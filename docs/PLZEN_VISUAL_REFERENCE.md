# Europe Explorer — Plzeň Visual Reference

**Status:** approved visual reference for destination landing pages  
**Reference implementation:** `seo-pages/places/czechia/plzen.js`  
**Purpose:** describe the visitor-facing design precisely so new landing pages reproduce the Plzeň look and feel without repeated subjective redesign or unnecessary audits.

This document records the rendered design and layout of the approved Plzeň page. Plzeň is the visual and structural benchmark; it is not an invitation to repeatedly re-audit or redesign the reference page.

## 1. Overall visual identity

- Dark, atmospheric, editorial travel-magazine style.
- Background is deep navy, with a restrained blue gradient in the hero.
- Warm amber/orange is the sole strong accent, used for breadcrumb details, labels, CTA, small highlights and hover states.
- Large, calm typography; generous whitespace; thin subdued borders.
- The page is one continuous destination story, not a collection of unrelated SEO panels.
- Main content width is controlled and centered. The hero has a wider, two-column composition on desktop; the story and related destinations use a narrower reading width.
- Same visual structure in all seven locales (cs, de, en, es, fr, it, nl). Text length and natural line wrapping may vary by language; this is not a design inconsistency.

## 2. Color palette

Values are taken from the Plzeň page CSS.

| Purpose | Color |
|---|---|
| Main page / shell background | `#101C2B` |
| Hero gradient start | `#142334` |
| Hero gradient middle | `#172B3E` |
| Hero radial glow | `#20394D` |
| Dark panel / CTA text background tone | `#142437` |
| Secondary dark panel | `#172B3E` |
| Main heading / brand | `#F4F1E9` |
| Main body text | `#E9EDF0` |
| Lead text | `#E6EDF0` |
| Supporting paragraph / editorial text | `#B9C6CF` |
| Secondary / muted text | `#81919D` |
| Muted kicker / brand secondary | `#9AABB7` |
| Warm accent / CTA | `#F2A65A` |
| Accent text in discovery cards | `#E5A45F` |
| Photo / card borders | `#40576A`, `#34495B` |
| Header / section separators | `#263647`, `#293B4C` |

Do not introduce bright white backgrounds, unrelated accent colors, gradients that compete with the hero, or heavy shadows that change the quiet dark editorial style.

## 3. Typography

Google Fonts imported by the reference:

- **Manrope** — brand wordmark, main H1, section H2, CTA and strong card titles.
- **DM Sans** — default body text, lead, editorial paragraph and general UI text.
- **DM Mono** — breadcrumbs, uppercase eyebrow/kicker labels, language selector, small technical-style labels and footer.

Typography characteristics:

- H1: Manrope, weight 600, responsive size `clamp(42px, 6vw, 76px)`, line-height 1.05, warm off-white, tight letter spacing (desktop `-3px`, reduced to `-1.8px` on mobile).
- Section H2: Manrope, weight about 650, responsive `clamp(23px, 3vw, 34px)`, line-height 1.2.
- Lead: DM Sans, responsive 17–20px, line-height 1.7.
- Editorial text: DM Sans, 15px, line-height 1.9.
- Supporting text: DM Sans, 14–15px, comfortable line-height around 1.65–1.85.
- Labels and eyebrow: DM Mono, around 10–11px, uppercase, letter spacing around 1.2–1.5px.
- Avoid excessive bolding, cramped line-height, oversized body copy or mixing in additional font families.

## 4. Header / top navigation

The header is a single dark horizontal bar above the hero:

- Minimum height: 76px.
- Horizontal padding: `12px clamp(22px, 5.5vw, 90px)`.
- Flex layout: brand on the left, language selector on the right.
- Bottom border: thin `#263647`.
- Background matches the page shell; no bright block or large drop shadow.

Brand:
- Link to the Europe Explorer map/home (`/`).
- Compact circular mark, 34×34px, thin muted blue-gray border, amber symbol centered inside.
- Wordmark “EUROPE EXPLORER / DISCOVER” in Manrope, 13px, weight 800, letter spacing 2px.
- Main wordmark in `#F4F1E9`; secondary “/ DISCOVER” lighter in weight and muted.

Language selector:
- Small uppercase locale codes (CS, DE, EN, ES, FR, IT, NL), not long language names.
- DM Mono, about 10px.
- Muted text by default; active locale and hover use amber text with subtle dark blue-gray background.
- Compact links with small padding and rounded corners; wrap naturally when needed.
- The active locale is marked semantically as the current page.

## 5. Page sequence and content hierarchy

The visitor sees sections in this exact order:

1. **Header / brand + language selector**
2. **Hero section**
   - localized breadcrumb
   - destination kicker / short editorial strapline
   - H1 with the destination name
   - concise lead paragraph
   - one short map-support sentence
   - one primary map CTA
   - representative destination photo and credit
3. **Editorial story**
   - section H2
   - one longer localized story paragraph
   - highlighted “Did you know?” fact panel
4. **Continue exploring Europe / Nearest 8**
   - localized section eyebrow, heading and short explanation
   - eight closest other eligible destinations, when available
   - destination cards and regional link
5. **Footer**
   - small Europe Explorer brand statement
   - localized back/home link

Do not reorder the hero CTA below the photo or story. Do not duplicate the main CTA lower on the page. Do not add a second introduction that repeats the hero lead.

## 6. Hero section

- Dark navy hero background with subtle radial blue glow and diagonal linear gradient:
  `radial-gradient(ellipse at 75% 35%, #20394D 0, transparent 45%)` over `linear-gradient(115deg, #142334, #172B3E 65%, #101C2B)`.
- Desktop padding: `58px clamp(24px, 8vw, 130px) 48px`.
- Breadcrumb appears first, above the hero content, with about 26px lower margin.
- Main hero uses a two-column CSS grid:
  - copy column around 1.05fr
  - image column around .95fr, minimum 340px
  - gap responsive to viewport, about 34–76px
  - vertically aligned around center
- Copy block maximum width: 760px.

### Breadcrumb

- One compact horizontal row.
- DM Mono, 10px, uppercase, letter spacing 1.2px.
- Amber country/region links and small separators; current destination subdued in gray.
- A short amber line precedes the breadcrumb.
- Breadcrumb is localized and reflects country → region → current destination.

### Kicker and H1

- Kicker precedes H1, muted blue-gray, uppercase DM Mono, 10px, with about 18px bottom margin.
- H1 is the destination identity and visual focal point: large Manrope, warm off-white, weight 600.
- Keep the heading concise and do not let an editorial tagline replace the actual destination H1.

### Lead, map support and CTA

- Lead is short, readable and brighter than the longer story text.
- One supporting sentence follows the lead, in a warm light amber tone, explaining what the visitor can explore on the map.
- One primary CTA follows the support text with about 25px top margin.
- CTA is an actual link to the map deep link with correct destination coordinates, zoom and locale.
- CTA appearance: amber `#F2A65A` rectangle, dark navy text, slight 3px corner radius, minimum width 220px, padding 16px 22px, bold 13px Manrope; arrow glyph on the right.
- It must be easy to tap and must remain immediately after the support text.

## 7. Main destination photo

- On desktop, photo sits in the right hero column, aligned as part of the same visual intro as the text.
- Use one representative, verified photo of the destination’s defining landmark or character—not a generic unrelated city view.
- Image is full available column width, natural height, natural aspect ratio:
  `width: 100%; height: auto; object-fit: contain`.
- Do not crop the main landmark to force a fixed card ratio. Do not use a fixed height or max-height that cuts off important parts.
- Thin muted blue-gray border; no heavy frame or decorative shadow.
- On mobile, image moves below the hero copy and CTA. It is not placed before the CTA.
- Credit sits directly below image in small muted DM Sans text, with the source and license links in subdued warm accent color.
- Provide accurate localized alt text. Image itself and credit/source/license remain consistent across locales unless the image changes.

## 8. Editorial story and fact panel

- Story section uses centered max width 1180px.
- Desktop padding: about 58px top and 66px bottom; mobile spacing reduces.
- Keep one editorial article with a clear H2 and one main paragraph.
- H2 uses Manrope, warm off-white, responsive 23–34px.
- Story paragraph uses DM Sans 15px, line-height 1.9, muted `#B9C6CF`.
- Story text adds context and details; it must not merely repeat the lead or become a long list/catalog.

Fact panel:
- Appears below the story paragraph, with about 28px top margin.
- Dark blue panel `#172B3E`, padding 18px 22px.
- Thin 2px amber left border.
- Text is compact, around 14px, line-height 1.7, warm light tone.
- A bold localized fact label (e.g. “Did you know?”) leads into one concise verified fact.
- The panel is a single highlight, not a stack of multiple cards.

## 9. Nearest 8 / discovery section

- This section follows the story and fact panel; it is separated from the rest by a thin dark blue-gray top border.
- Section padding: `34px clamp(22px, 5.5vw, 90px)`.
- Inner content max width: 1180px, centered.
- Localized region label first: DM Mono, 11px, uppercase, letter spacing 1.5px, amber.
- Main section heading next: Manrope, bold 700, responsive 22–32px, warm off-white.
- Intro paragraph: muted gray-blue, line-height 1.7, max width 720px.
- Destination cards appear below with about 22px top margin and 12px grid gap.
- Cards use responsive grid `repeat(auto-fit, minmax(210px, 1fr))`.
- Card design: dark `#142437` fill, 1px `#34495B` border, 12px radius, 16px padding, horizontal flex layout.
- Card title is strong and off-white; localized descriptive note is smaller muted `#AAB8C2`; distance, when present, is small monospace amber.
- Destination photo, when available, appears on the right of the card, around 30% width / max 180px, 16:9, rounded 8px, cover-cropped within the small card thumbnail only.
- Exactly eight nearest eligible destinations are shown when available. They are data-driven and localized; do not hand-build or invent a city list for each page.
- Regional link appears after the grid in amber.

## 10. Footer

- Footer is a simple, understated closing bar; no large multi-column sitemap or unrelated promotional blocks.
- Top border: thin `#293B4C`.
- Padding: `20px clamp(22px, 5.5vw, 90px)`.
- Desktop: brand statement left, back/home link right, vertically centered and spaced apart.
- Text uses DM Mono, 10px, uppercase, letter spacing around .7px, muted `#81919D`.
- Link is pale gray-blue by default and amber on hover.
- On mobile, footer items stack vertically and align to the start.

## 11. Responsive behavior

Breakpoints used by the reference:

- **850px:** hero switches from two columns to one column; photo follows the copy and CTA; hero/story spacing becomes tighter.
- **520px:** header stacks brand and language selector; language links align left; hero padding becomes about 35px 22px 38px; H1 letter spacing reduces; CTA becomes full width; story and footer spacing reduces; footer stacks vertically.

Mobile hero order is mandatory:
**breadcrumb → kicker → H1 → lead → map-support text → primary CTA → photo + credit → editorial story → fact → Nearest 8 → footer.**

The image should appear early after the CTA but does not have to fit entirely in the first screen. Preserve readability and natural image proportions; do not compress the content unnaturally just to force everything above the fold.

## 12. Seven-language consistency and review scope

- The same template, CSS, section order and component styling serve all seven locales.
- Translate all visible visitor-facing text: breadcrumb, kicker, lead, map-support text, CTA, image alt, story heading and paragraph, fact label and fact, Nearest 8 heading/intro/cards, regional link, language accessibility label and footer link.
- The page must read naturally in its own language. Do not allow accidental English/German/Czech fragments to leak into another locale. Proper names and accepted international terms are fine.
- Natural differences in word length, wrapping, or paragraph height between languages are acceptable.
- Review only the new or explicitly changed page: confirm the Plzeň visual pattern, section order, language purity, functional CTA, responsive hero/photo order, and absence of visible broken/duplicated content.
- If the rendered page is clean and its relevant CI checks pass, mark it complete and stop. Do not keep searching for theoretical issues, re-audit unrelated pages, inspect harmless source-code peculiarities, or reopen approved destinations without a concrete reported problem.
- Plzeň itself is the approved reference and should not be repeatedly rechecked or redesigned.

## 13. Reference source

- Plzeň implementation: `seo-pages/places/czechia/plzen.js`
- Shared West Bohemia breadcrumb and related-destination section: `seo-pages/_lib/west-bohemia-navigation.js`
- This document describes the existing approved visitor-facing pattern; it does not authorize changes to shared runtime, map logic, SEO routing, or the geographic Nearest 8 algorithm.


## 16. Future-ready color themes and device preference — approved design preparation

**Status: approved design direction for a later implementation; this section does not require the theme switcher to be implemented during current destination production or corrective work.**

The Plzeň reference and this standard define the shared Europe Explorer page frame and its visual identity. Future color themes must be alternate palettes of that same design system, not separate layouts, page templates, or independent microsite designs.

### 16.1 Preserve the current Dark design as the base

- The existing Europe Explorer dark/navy design with its warm amber/orange accent remains the baseline and the first supported theme.
- The current shared layout, typography, spacing, components, navigation, responsive behavior, branding, and content hierarchy remain consistent across themes.
- New themes change color tokens and theme-specific contrast details only; they must not invent a new page design or alter the approved Plzeň structure.
- The initial preparation should centralize reusable interface colors as CSS custom properties/design tokens where practical, rather than scattering hard-coded colors through shared components.
- Keep this preparation scoped to the landing-page shared frame and its styles. Do not modify the interactive map application, map controls, map data, or map-specific behavior as part of this standard.

### 16.2 Automatic theme from the visitor's device

- On a first visit, use the device/browser color preference through `prefers-color-scheme`: dark preference selects Europe Explorer Dark; light preference selects Europe Explorer Light once that theme is implemented.
- Provide an explicit **“Automatic / According to device”** choice so visitors can return to system-driven behavior after manually selecting a theme.
- If the visitor has a saved manual preference, that preference takes precedence over the current device setting until the visitor chooses Automatic again.
- If a requested theme is not yet available, use the current Dark baseline as a safe fallback.

### 16.3 Simple manual switch in the menu

- Provide an easy-to-find, accessible theme setting in the shared site menu or settings area.
- The visitor can switch themes without reloading the page.
- Persist the manual preference locally (for example with `localStorage`) so it remains selected on later visits.
- Offer at least the following choices as they become available: **Automatic / According to device**, **Europe Explorer Dark**, and **Europe Explorer Light**.
- Later, additional coordinated color palettes may be offered (for example teal, green/nature, or violet spectrum). Keep the set intentional and consistent with the Europe Explorer brand; do not allow color variety to compromise readability or contrast.

### 16.4 Implementation and accessibility requirements

- Define theme colors through shared design tokens/CSS custom properties and apply them consistently to page background, text, panels/cards, borders, links, buttons, focus states, menus, and dialogs.
- Verify readable text contrast and visible keyboard focus in every theme; color must not be the sole way to convey status or meaning.
- Test the shared page frame on narrow mobile and desktop widths, including menu states and long localized labels across all seven supported locales.
- Avoid a flash of the wrong theme on initial load: apply the saved/system theme early in the page initialization where the architecture allows.
- Keep theme preference independent from locale, destination content, SEO metadata, canonical/hreflang, URLs, map deep links, and geography/Nearest 8 data.
- Theme support must not require separate HTML/SEO page copies per palette or trigger regeneration of destination editorial content.

### 16.5 Rollout order

1. Preserve and document the current Plzeň-approved Dark visual design as the baseline.
2. During preparation before the planned corrective pass, identify and centralize shared color tokens where practical, without changing the visible current theme or page layout.
3. Complete the current Croatia destination production without introducing a theme redesign into that workflow.
4. Use this standard and the approved Plzeň reference during the subsequent corrective pass; correct page structure and shared styles while keeping Dark appearance unchanged.
5. After that pass, implement and validate the manual switch and system preference behavior, then add Light and further palettes incrementally.

Do not claim automatic device detection, manual switching, persistence, or alternate palettes are live until the corresponding implementation and tests have actually passed.

## 17. Future hotel-search CTA on destination landing pages

**Status: approved future design preparation only. Do not display or implement the hotel-search button during current destination production or the corrective pass unless a separate implementation task explicitly authorizes it.**

Destination pages may later include a shared, localized accommodation-search CTA that connects visitors to an affiliate hotel-search experience (planned partner candidate: Stay22). This should be a reusable feature of the landing-page template, not custom markup manually added to individual destination files.

### 17.1 Placement and visual treatment

- Future placement: **inside the main destination-content flow, after the editorial story and fact panel, but before Nearest 8**. Prefer placing it immediately after the localized “Did you know?” fact panel.
- This is a deliberate visitor-journey position: the visitor has already learned about and connected with the destination, so accommodation search feels like a useful next step rather than an advertisement shown before the destination story. It remains visible without being buried at the very bottom.
- Do not place the CTA directly below the hero, above the editorial story, or after Nearest 8 / immediately before the footer.
- Keep it visually subordinate to the hero's primary map CTA. It must not compete with the destination H1, map action, or editorial content.
- Follow the approved Plzeň design system: dark navy panel, restrained blue-gray border, warm amber/orange CTA accent, Manrope for the CTA label, DM Sans for supporting copy, and generous but compact spacing.
- Use a concise localized invitation and one clear button, for example “Find accommodation nearby” / “Search hotels nearby”; adapt naturally to each language rather than translating word-for-word.
- The component must be responsive, accessible, keyboard operable, and comfortable to tap on mobile.
- Do not add a generic hotel image or decorative graphic unless a later approved implementation establishes a verified, reusable asset.

### 17.2 Destination-aware linking

- The CTA should pass the current destination context to the partner search when the partner integration supports it: destination name and/or slug, and coordinates where useful and supported.
- Cities, regions, and individual attractions may need different nearby-accommodation search behavior; define this in the shared component/configuration rather than hardcoding one-off links in page content.
- Verify Stay22's current affiliate tools, deep-link parameters, attribution/tracking, terms, and destination targeting before implementation. Do not assume an API, map embed, or arbitrary coordinate search is available.
- Keep the destination page and Europe Explorer map fully usable without the affiliate provider. Partner content must not replace the site's own map or geographic discovery features.

### 17.3 Seven-language and SEO requirements

- The shared component must provide natural, complete copy and accessible button labels for all seven supported locales: cs, de, en, es, fr, it, nl.
- Affiliate destination parameters must not alter the landing page's canonical URL, hreflang, H1/title, editorial content, map deep link, or Nearest 8 data.
- Keep affiliate disclosure and link attributes (including appropriate sponsored-link marking) in the shared implementation and follow applicable disclosure requirements.
- Avoid adding provider scripts, network calls, or affiliate tracking to pages before the feature is actually enabled and reviewed.

### 17.4 Rollout boundaries

1. During the corrective pass, preserve the current live page structure and footer; do not insert visible placeholder buttons, empty CTA panels, provider scripts, or provisional affiliate URLs. The approved future position is after the “Did you know?” fact panel and before Nearest 8.
2. Keep this design direction documented in the shared Plzeň standard so future implementation can be done once and reused across destination pages.
3. Implement the shared CTA only as a separate, scoped feature after partner access, linking behavior, tracking, localization, and disclosure requirements are verified.
4. When implemented, test representative city, region, and attraction pages in all seven locales and on desktop/mobile; confirm the map CTA remains primary and the affiliate CTA does not break layout or SEO.

Do not claim hotel search, Stay22 integration, affiliate tracking, or commission functionality is live until implemented and verified.


## 19. Geographic breadcrumb levels

- City and destination pages use exactly `country › region › destination` when the region is supported by active geography data.
- Regional hub pages use exactly `country › region`; never append the region name a second time as a current destination segment.
- Resolve the area from active regional-hub membership, a valid regional parent, or a real localized source breadcrumb. Do not invent a region from generic page prose or use the country as a substitute.
- Keep the same hierarchy in all seven locales and preserve existing Plzeň layout, separator, color and typography rules. This is a data/navigation correction, not a new visual design.

## 18. Single upper breadcrumb rule — shared middleware

- The hero must show exactly one visible upper breadcrumb row, localized as Europe/country → region → current destination, consistent with the Plzeň reference.
- Some page source files already render the hero breadcrumb themselves (often `.eyebrow` or `aria-label="Breadcrumb"`). Shared `seo-pages/places/_middleware.js` must detect and reuse that existing row rather than inject another top row.
- Pages without a source-level breadcrumb receive the shared middleware breadcrumb at the top. Do not remove or suppress the standard lower breadcrumb trail added by middleware.
- Avoid duplicate upper rows such as a sentence-case localized trail followed by a second uppercase country/region/destination trail. This is a shared rendering rule for all active destination and regional pages and all seven locales, not a per-page patch.
- Validation should include rendered examples from several countries and locales and assert exactly one breadcrumb navigation before the H1/hero content, while confirming the lower breadcrumb still exists.


Implementation note (2026-12-31): shared middleware recognizes source breadcrumb classes `eyebrow`, `breadcrumb`, and `crumb`, plus localized `aria-label="Breadcrumb"`, so it reuses the page's upper trail and only appends the lower trail.


## 19. Breadcrumb duplication cleanup (2026-12-31)

- Keep exactly the Plzeň-standard upper breadcrumb rendered by the destination page (for example `AUSTRIA › UPPER AUSTRIA › HALLSTATT`).
- Remove the redundant generated/page-source row that begins `Europe / Europa / Evropa › …`, whether it appears at the top or inside the story between “Did you know?” and Nearest 8.
- Preserve the standard lower breadcrumbs/footer trail.
- The space between the “Did you know?” panel and Nearest 8 remains reserved for the dormant Stay22 CTA; affiliate feature flag stays OFF, so no visible CTA/widget is rendered.
- Shared middleware applies the cleanup to all active destination pages and seven locales. Audit rendered output in multiple countries/locales and assert one Plzeň-standard upper breadcrumb, no Europe-prefix middle row, and intact lower breadcrumb.


CI trigger note (2026-12-31): middleware regex literals corrected in commit `40e59d9` after static SEO render reported `Invalid regular expression flags`. This note is a small main-branch trigger commit; follow-up CI must confirm one Plzeň-style upper breadcrumb, no Europe-prefix upper/middle row, lower breadcrumb intact, and production deploy SUCCESS. Do not weaken audit checks to make the run pass.

Audit follow-up: fixed malformed escape sequences in the Europe-prefix breadcrumb assertions (`scripts/seo-audit.mjs`, commit `dbcec1d`). Checker criteria unchanged; trigger a fresh main CI to validate.


## Deferred PSČ characteristic-place list (2026-12-31)

- Temporarily remove the full section titled like “Místa, která vystihují [destinaci]” / “Orte, die [destinaci] prägen” / “Places that define [destination]” and localized equivalents from all active destination pages.
- Remove the entire section, including intro copy and map-linked POI list; do not replace it with filler or another section.
- This is a future PSČ-layer feature. Rebuild later using postal-code/POI data, correct Europe Explorer map deep links, and the Plzeň palette (amber/gold links, not default dark-blue links). Trello spec: https://trello.com/c/TU8B0vj7/34-seo-landing-pages-m%C3%ADsta-kter%C3%A1-vystihuj%C3%AD-destinaci-p%C5%99es-pr%C5%AFchod-ps%C4%8D-vrstvy
- Keep the fact panel, Nearest 8, upper Plzeň-standard breadcrumb, and lower breadcrumbs untouched. The dormant Stay22 CTA slot remains empty while feature flag is OFF.
- Shared middleware strips the full matching section from rendered active pages; SEO audit flags any remaining localized heading. Check Seekirchen plus pages across countries/locales and verify Nearest 8 and breadcrumbs remain.
