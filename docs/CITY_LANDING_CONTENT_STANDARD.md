# Destination Landing Page Standard — Europe Explorer

**Status:** Updated editorial and UX standard  
**Scope:** Public, indexable landing pages for cities, towns, regions, landmarks, cultural and historical places, and other meaningful European destinations.  
**Languages:** Czech (cs), German (de), English (en), Spanish (es), French (fr), Italian (it), Dutch (nl).  
**Current structural and visual reference:** Plzeň — approved responsive hero, landmark photography, editorial story placement, and Europe-wide related-destination discovery.  
**Editorial quality benchmark:** Bruchsal — distinctive, researched destination storytelling.  
**Existing technical reference:** České Budějovice — SEO metadata, localized routes, and map deep-link baseline.

## 1. Purpose and product model

Europe Explorer has two connected but independent product layers:

1. **Interactive map:** the geographic discovery experience, supported by its own application, data, rendering, controls, and map-specific behavior.
2. **Destination landing pages:** a curated network of indexable editorial pages that introduce places, help visitors understand why they matter, and guide visitors to the relevant map view and other related destinations.

The landing-page layer complements the map. It does not replace it, reproduce its database, or attempt to display all map content on one page. The map may contain many more points of interest than there are landing pages. A place does not need its own landing page to appear on the map, and a landing page may be published before its map coverage is complete.

A destination landing page must:
- introduce one destination with a distinctive, well-researched editorial voice;
- give visitors a clear reason to explore it;
- lead to the relevant Europe Explorer map view;
- connect the destination to a carefully selected set of nearby or meaningfully related landing pages;
- provide a consistent, accessible experience across desktop and mobile;
- work as a valuable page in its own right, without becoming a long-form article or an attraction catalogue.

**The target is a landing page with the editorial quality and sense of place demonstrated by the Bruchsal reference text, not a long travel guide.**

## 2. Two layers — strict separation

### 2.1 Landing pages

Landing pages contain curated editorial content and navigation between destinations. Their visible content is intentionally compact:
- destination identity;
- a distinctive editorial headline or subtitle;
- one concise hero lead and, where the destination warrants it, a separate longer editorial story below the hero photograph;
- a short, coverage-aware explanation of what visitors can discover in the map;
- one primary map CTA;
- a curated section of nearby and related destinations.

Do not turn a landing page into a full catalogue of attractions, a list of postal areas, a database export, or a long encyclopedic article.

### 2.2 Interactive map

The interactive map remains the dedicated place for browsing geographic points of interest and exploring the wider dataset.

**This document does not authorize changes to the map application or map data layer.** In particular, the following are outside the scope of landing-page content work and must remain untouched unless separately requested and specified:
- map application architecture and rendering;
- map database, data model, records, and ingestion;
- markers, clusters, filters, map controls, and map interaction;
- existing map discovery behavior;
- existing map-specific URLs and deep-link parameter semantics;
- map loading, state management, caching, and performance behavior.

Landing pages may link to the map using the existing validated deep-link mechanism. They must not require changes to that mechanism.

## 3. Shared page frame and destination-specific content

All destination landing pages should use one shared Europe Explorer page frame wherever the existing architecture allows it. The shared frame is the reusable presentation shell; it is not the interactive map application.

### 3.1 Shared frame

The shared frame owns elements that should remain consistent across destinations:
- site header and logo;
- primary navigation/menu;
- language switcher;
- global typography, colors, spacing, and visual design tokens;
- shared responsive layout rules;
- common footer;
- shared Ko-fi support link, where used by the current product design;
- reusable accessibility and navigation behavior.

Reuse the existing Europe Explorer visual identity, including the dark/navy and amber design language. Do not create a separate microsite style for destination pages.

Implement shared elements once in a reusable layout or equivalent shared template where practical. Do not copy and independently maintain the same header, menu, and footer markup in every destination file. The shared frame and all destination-specific SEO content must be included in the server-generated HTML response; do not make search-engine access depend on client-side JavaScript assembling the page.

The shared frame must not import, fork, or modify the map application. It must not change the map's own header, controls, or interface.

### 3.2 Destination-specific content

Each destination supplies its own data and editorial content to the shared frame:
- canonical destination name and type;
- localized SEO title and meta description;
- localized editorial headline/subtitle;
- localized introductory text;
- verified destination coordinates and map framing values;
- map coverage status and corresponding support copy;
- localized CTA label;
- curated nearby/related destination links;
- structured-data facts and social metadata.

The shared frame controls presentation. The destination content controls what makes each page unique.

### 3.3 Avoid unnecessary complexity

Do not build a generic page-builder or a large content-management system merely to support this standard. Prefer a small, explicit, maintainable destination data structure and shared layout. Preserve existing route conventions and working SEO behavior.


### 3.4 Geographic hierarchy and breadcrumb navigation

Europe Explorer uses a deliberate, content-rich geographic navigation hierarchy. The intended visitor path is:

**Europe Explorer welcome page → country index → country page → regional page → destination page**

Not every destination must have every intermediate level. Where a region is meaningful and implemented, a destination should link to its region; the region should link to its country; the country should link back to the country index. The country index and welcome page provide the broader discovery context and links into the interactive map.

Use a visible, localized breadcrumb trail near the top of each applicable landing page. Breadcrumbs are navigation, not decorative labels:
- Every ancestor that has a real, implemented page must be a normal crawlable HTML anchor with a valid localized URL.
- The current page is the final breadcrumb item and is not linked to itself.
- Breadcrumbs must be rendered in the server-generated HTML, work without client-side JavaScript, have a clear accessible navigation label, and remain usable on mobile.
- Use consistent names, separators, spacing, focus states, and visual treatment across destination, region, country, country-index, and welcome pages.
- Preserve canonical URLs, hreflang alternates, and locale consistency. A breadcrumb must never send a visitor to a different language unexpectedly.
- Do not create a fake link, placeholder route, or link to a page that does not exist. If an ancestor page is not implemented yet, omit that ancestor link until its real page is available; do not make the breadcrumb misleading.

The hierarchy is a network of useful editorial pages, not a chain of empty SEO shells. **No level may be published as an empty or placeholder directory.** Each region, country, country index, and welcome page must have its own substantive, researched, localized content, a clear purpose, and useful onward links. A page should help visitors understand the geography and choose what to explore next; it must not merely repeat a list of child links.

Country pages should introduce the country, its defining geography, history and cultural character, and provide curated entry points to its meaningful regions and destinations. Regional pages should explain the region's identity and scope, highlight selected destinations and stories, and lead to the relevant country page. The country index should present the available countries with concise, useful distinctions. The welcome page should explain Europe Explorer and guide visitors into country discovery and the map.

Connect editorial pages to the interactive map with contextual, prominent links using the existing validated map deep-link mechanism. The welcome page and relevant country/region pages should make map discovery an obvious next step. Do not invent new query parameters or change map behavior as part of breadcrumb work; inspect and reuse the current map URL contract.

### 3.5 Structured data and breadcrumb SEO

Where appropriate, add Schema.org `BreadcrumbList` JSON-LD that exactly matches the visible breadcrumb order, labels, and canonical localized URLs. Use absolute canonical URLs in structured data. Do not include the current page as a linked ancestor unless the chosen Schema.org representation explicitly models it as the final item; keep visible and structured navigation consistent.

Breadcrumb markup and JSON-LD are supplementary signals, not a promise of a Google rich result or ranking improvement. Prioritize accurate hierarchy, crawlable internal links, unique page value, canonical/hreflang correctness, and a coherent user journey. Validate structured data and rendered HTML as part of the page checks.

### 3.6 Welcome-page country guide picker

The existing Europe Explorer welcome page remains the primary entry point. Do not create a competing welcome page or redesign its established discovery cards merely to introduce the geographic content hierarchy.

The welcome-page **Choose an area** action is the entry into country discovery. It must open a localized, mobile-friendly list of real country guide pages sourced from `data/geography/countries.json` and validated by `data/geography/countries.schema.json`.

- Show only active country guide records with an implemented route and the current locale's localized name and description.
- Do not populate this picker from postal-code records, map coverage, Bundesländer, districts, or county filters. Those are not the editorial country-navigation model.
- Do not show placeholder links for countries without a real country page. Additional countries appear when their localized page and catalogue record are implemented.
- Country guide availability and interactive-map data availability are independent. A guide may exist before its map data is complete; the country page must describe map coverage accurately and use only the established map deep-link mechanism.
- Keep the map's own filtering and selection capabilities separate. Replacing the welcome-page picker must not change map data, map filters, map routes, or map behavior.
- Keep the picker visually consistent with the existing dark navy and warm accent design, accessible by keyboard, and usable on narrow mobile screens.

The country page is the next level after selection. It should provide links to its implemented regional pages and destination pages, so the picker does not need to duplicate the full regional hierarchy inside a second navigation system.


### 3.7 Country guide implementation and onward navigation

Country guides are public SSR editorial pages, not map-country filters or empty regional directories. Every country guide must provide a researched, original country introduction; explain the country's major geographic and cultural contrasts; link to the established map using the existing `view=map`, ISO country code, focal coordinates, zoom and locale parameters; and offer useful onward discovery.

- Use the shared country-guide renderer at `seo-pages/_lib/country-guide-renderer.js` and localized editorial data in `seo-pages/_data/country-guides.js` for the country routes that use this implementation.
- Each route must exist as `seo-pages/places/{country}.js` and return a server-rendered HTML response for all seven supported locales.
- Add a country to `data/geography/countries.json` only after its route and all supported localized content exist. The picker reads this catalogue; it does not infer pages from destination records or map coverage.
- Country pages may link only to destination or regional routes that have real source implementations. Never construct a URL merely because a city or region is mentioned in editorial copy.
- Where a place is useful to introduce but does not yet have its own landing page, it may appear as a non-clickable editorial card. It must not be styled or presented as a link.
- Do not claim production deployment or indexing from a source commit or successful CI run. Keep `deployment_verified` false until the public route has been independently checked.
- Keep country map coverage wording factual. A country guide's existence does not establish that the map contains complete or comprehensive POI coverage for that country.

Country guide tests must validate the catalogue schema, unique country codes/routes, seven-locale coverage, SSR route sources, and the existence of every destination route linked by a country guide.


### 3.9 Destination navigation cards — image-led compact cards

This presentation rule applies to cards that link from one destination landing page to another, including local-cluster navigation and related-destination discovery. It does not automatically apply to unrelated UI cards, map markers, product cards, or editorial hero photography.

**Card structure**
- Render each destination as one full-width, server-rendered HTML anchor with a real localized `href`. The entire card, including its image and text, is one click/tap target.
- Use a horizontal two-part layout: destination name and short localized type/context label on the left; a representative destination photograph on the right.
- Stack cards vertically in a single column on narrow mobile screens. Keep consistent gaps, card heights, alignment, border radius, background, border, and focus/hover treatment across the same navigation section.
- The image occupies approximately 30% of the card width, with a practical mobile minimum around 100px and a maximum around 180px. Keep the text column flexible and prevent long names from overflowing or colliding with the image.
- Use a stable image frame with `object-fit: cover` for these small thumbnails. This is a deliberate thumbnail crop and does not change the separate hero-image rule, where the representative photograph must be shown in full.
- Preserve the existing Europe Explorer navy/amber visual identity. Use consistent text hierarchy: destination name first, short type/context label second. Do not rely on browser-default link colors or underlines.

**Image source and fallback**
- Use a verified, destination-specific image asset already maintained for the target landing page (prefer its canonical `PHOTO.src` or the project's established destination-image metadata).
- Never construct, guess, shorten, resize, or rewrite an image URL by manipulating Wikimedia thumbnail paths or other provider URLs. A smaller thumbnail URL may be used only when that exact URL has been independently verified to load.
- Keep image source, author, license, and attribution metadata consistent with the target destination's existing photo record. Do not introduce an image whose usage rights or provenance are unknown.
- The image must depict the linked destination, not a generic city illustration, unrelated landmark, or decorative placeholder.
- If no verified image is available, render a clean text-only destination card using the same card system. Never show a broken-image icon, raw alt text, an empty image frame, or a guessed fallback image.
- Where the destination name is already visible next to the image, treat the thumbnail as decorative for assistive technology (`alt=""`) unless the image conveys additional information that is not present in the text. If meaningful image content is used, provide a concise localized alt description.

**Accessibility, performance, and validation**
- Keep the destination name as the link's clear accessible name. Ensure keyboard focus is visible and the complete card is operable by keyboard and touch.
- Use explicit image dimensions or an aspect-ratio frame to prevent layout shift; use lazy loading and async decoding for below-the-fold navigation thumbnails.
- Validate every configured image URL before release and check the rendered cards at narrow mobile and desktop widths. Confirm that no image is broken, distorted, or associated with the wrong destination.
- Keep the card's text and image within the same anchor. Do not create a separate image link beside a separate text link.
- The navigation remains useful without images: valid links and localized names must still render when an image is unavailable.

This is the approved default for destination-to-destination navigation cards. Apply it consistently to new and reworked destination pages where this card pattern is used; do not redesign unrelated components as part of adoption.

## 4. Required destination page structure

Use this content order for every destination. Adapt spacing and layout responsively without changing the logical hierarchy.

### A. SEO title and metadata

Purpose: communicate the destination and its strongest meaningful distinction in search results.

Guidance:
- Include the canonical destination name.
- Add a concise, distinctive descriptor where useful.
- Avoid keyword stuffing and repetitive generic phrases.
- Localize naturally for the target language.
- Write a unique meta description that accurately represents the page.

### B. Destination identity (H1)

Use the canonical destination name as the visible H1. The H1 must clearly identify the place and must not be overloaded with SEO keywords.

### C. Editorial headline or subtitle

Place a short, engaging editorial headline close to the H1. It should express the character, story, historical role, landscape, culture, or distinctive atmosphere of the destination.

Example:
**Bruchsal — barokní elegance na cestě mezi Rýnem a Kraichgau**

The headline must be specific to the destination. Do not use the same generic formula for every city.

### D. Original introductory text

This is the heart of the landing page.

Write a concise, engaging lead for the hero, then place the fuller destination story in a separate editorial section after the hero photograph. The approved Bruchsal reference is the quality and approximate-depth benchmark for the longer story:

> Na první pohled může Bruchsal působit jako klidné jihoněmecké město, které zůstává trochu ve stínu nedalekého Karlsruhe. Jenže stačí zamířit k jeho baroknímu zámku a člověk rychle pochopí, že tohle místo má mnohem výraznější příběh. Reprezentativní sídlo špýrských knížecích biskupů patří k nejpůsobivějším barokním zámeckým areálům v jihozápadním Německu. Jeho slavné schodiště, slavnostní sály a promyšlená architektura připomínají dobu, kdy se zdejší kraj stal dějištěm církevní moci, uměleckých ambicí a reprezentace. Bruchsal přitom není jen kulisou jednoho velkého zámku – je to město, které stojí za to objevovat i mimo jeho nejznámější památku.

The Bruchsal text is a benchmark, not reusable boilerplate. Every destination needs its own original text. The hero lead and the longer story serve different purposes: the lead quickly establishes the destination's identity; the story below the photograph develops its history and character without repeating the lead.

Editorial requirements:
- **Target length: 700–800 characters including spaces for the longer editorial story in each language.** Keep it to one compact, coherent paragraph. The Bruchsal example remains the quality and storytelling benchmark, not permission to write a long article. A modest deviation is acceptable only when the subject genuinely requires it; do not routinely exceed 800 characters.
- Create a coherent introduction, not a sequence of disconnected facts.
- Give the reader a sense of place and a reason to care.
- Prefer a strong, verified story, historical connection, cultural identity, landscape, architectural character, or defining event over generic tourism language.
- Use concrete details naturally. Do not force a list of attractions into the paragraph.
- Keep the language engaging and readable, not academic or encyclopedic.
- Do not pad the text to reach a word count. A smaller place may need a shorter introduction; a complex destination may need slightly more context.
- Verify historical and factual claims using reliable sources.
- Do not invent superlatives, dates, associations, opening hours, or cultural claims.
- Do not expose postal codes, postal-area segmentation, internal IDs, database fields, or internal project terminology.

### E. Map support sentence

Immediately after the editorial introduction, add a short localized sentence that explains that visitors can continue discovering the destination and its surroundings in the Europe Explorer map.

The wording must reflect the actual map coverage status. It must not promise that a complete set of attractions is already available when it is not.

Use one of these content states, rendered as ordinary localized page copy:

- **mapped:** the destination has meaningful map coverage. Example Czech wording: „Další zajímavosti z města i okolí najdete na mapě Europe Exploreru.“
- **partially_mapped:** some content is available and more is being added. Example: „Další zajímavosti z města i okolí postupně doplňujeme na mapu Europe Exploreru.“
- **not_mapped:** meaningful destination coverage is not yet available. Example: „Mapové zajímavosti z této oblasti pro vás připravujeme.“ Do not imply that the destination already has a populated map view.

The state and wording must be based on known project data, not guesswork. Localize the message naturally in all supported languages. Do not use a time promise such as „už brzy“ unless there is a real, approved delivery commitment.

### F. Primary map CTA

Place one prominent primary CTA directly after the map support sentence.

Canonical Czech CTA: **Prozkoumat na mapě**

The CTA must:
- open the existing Europe Explorer map application;
- use the existing validated destination-specific deep link;
- preserve the existing deep-link parameter semantics;
- open a useful focal point for the destination;
- use a touch-friendly target and accessible link text;
- be localized naturally in all seven languages.

Do not create a new map URL mechanism as part of this work. Do not change map behavior to accommodate a landing page.

### G. Editorial story and Europe-wide destination discovery

The approved Plzeň structure separates the compact opening from the longer editorial story and the onward discovery network. Preserve this distinction:

1. The hero introduces the destination with its breadcrumb, short editorial kicker/headline, H1, concise localized lead, map-support sentence, and one primary map CTA.
2. The representative photograph appears in the hero immediately after the CTA on mobile, or alongside the text on desktop.
3. The longer destination-specific editorial story follows the hero and photograph. It adds historical, cultural, architectural, geographical, or human context rather than repeating the short lead.
4. The related-destination section follows the story. It connects the current destination to a curated set of other published places.

The longer story is not a generic promotional paragraph. It should deepen the visitor's understanding of the destination and remain original, fact-checked, readable, and proportionate to the subject. Do not turn it into an exhaustive attraction catalogue.

#### Europe-wide discovery heading and regional context

Use a broad, Europe-wide invitation as the main discovery heading. Canonical Czech wording: **„Pokračujte v objevování Evropy“**. Localize the intent naturally in all supported languages. Do not make the main invitation specific to the current region, because the relationship network may later connect destinations across regional and national borders.

Keep the actual geographic region visible as a smaller contextual label above the heading (for example, **„Západní Čechy“**). Preserve the real region page link below the destination cards (for example, **„Západní Čechy – Právě prohlížíte“**). The broad Europe-wide heading does not replace, rename, or remove the geographic hierarchy.

The short discovery introduction should explain that the recommended places are connected by geographic, historical, cultural, or editorial relationships. It must not claim that all recommendations are in the same region or country when they are not.

#### Curating related destinations

The section should connect visitors to a carefully selected mix of:
- nearby cities and towns;
- significant landmarks and monuments;
- historic centres and cultural locations;
- important natural destinations;
- destinations in other regions or countries where a genuine relationship exists.

Do not restrict the eight destinations to the current administrative region, country, or city. A page may link to another landmark in the same city, a nearby town, a castle, a historic centre, or a destination across a national border. The selection is not manually curated: it is determined strictly by the eight smallest Haversine distances among eligible published landing pages.

Each item must link to a real published landing page, use its localized destination name, and remain visually compact and easy to scan. An approximate straight-line distance may be shown when calculated from verified representative coordinates; label it as approximate and never invent it.

Do not add extra destinations because they are editorially important or remove a destination because it seems less relevant. The eight-nearest rule is the selection rule for this section.


### H. Optional representative destination photograph

A destination landing page may include one carefully selected representative photograph when it adds genuine visual context and helps visitors recognize or understand the place. Photography is supplementary editorial media, not a substitute for original destination-specific text, verified facts, useful internal links, or the map CTA.

The initial rollout may use photographs hosted by Wikimedia Commons and loaded directly from the original Wikimedia image service. This is a lightweight first phase; it does not require copying image files into the repository. Do not assume that an image is reusable merely because it appears on Wikipedia or can be opened in a browser. Verify the individual file's reuse terms before publication.

For every published image, retain enough source and rights metadata to identify and verify it later:
- provider/source (for example, Wikimedia Commons);
- image URL actually used by the page;
- original file-description page URL (not only the raw image URL);
- image title or a concise subject description;
- creator/photographer as credited on the file page;
- exact license name and version, plus the license URL;
- any changes made to the image, if applicable;
- localized, meaningful alternative text describing what the image actually shows.

Show an appropriate visible credit near the image, including the creator and license, with a link to the original file-description page and, where practical, the license terms. Follow the specific license's attribution and ShareAlike requirements. Do not use files with unclear rights, non-commercial-only restrictions, or terms that have not been checked. A source link alone is not permission to reuse an image.

Image selection and presentation:
- Prefer a real photograph of the exact destination or landmark. Do not label a generic regional or stock photograph as a photograph of a specific monument.

**Choose the city's defining landmark — not merely a pleasant view.**
- Before searching for an image, identify the single place, structure, or landscape feature that most clearly represents the destination's identity. For a city with a widely recognized landmark, that landmark should normally be the subject of the main landing-page photograph.
- The defining subject may be a cathedral, castle, historic square, city gate, bridge, distinctive building, or an exceptional natural feature. It must be genuinely and recognizably connected to the destination.
- Select a photograph that actually shows that defining subject. A generic skyline, rooftops, distant panorama, or attractive street view is not an adequate substitute when the city has a clear, more characteristic landmark.
- For smaller towns without a famous monument, choose the most distinctive real feature that best expresses the character of that particular place. Do not force a landmark where none exists.
- Verify that the photograph depicts the claimed subject and that its source, creator, and reuse license are documented. Do not choose an inaccurate image simply because it is visually attractive or easy to source.
- If no suitable, verifiable photograph of the defining subject can be found, omit the photograph rather than use an unrelated or misleading image.
- Use only an image that is relevant, accurate, sufficiently clear, and suitable for the page's context.
- A photograph is optional. Do not delay an otherwise complete landing page just because a suitable, properly licensed image has not yet been found.
- Preserve the established mobile-first hierarchy: destination identity, editorial hook, map support copy, and the single primary map CTA form one compact opening block. Photography must never displace or visually separate the CTA from this opening block.
- **Desktop / wide screens:** when there is sufficient width, use a balanced two-column hero composition. Keep the destination identity, headline, introductory text, map support sentence, and primary CTA together in the text column; place the representative photograph alongside that editorial content in the second column. The image should feel integrated into the opening composition, not detached in a distant lower section. Do not shrink the text column so much that the introduction becomes awkward to read.
- **Mobile / narrow screens:** stack the hero into one column. Show the H1 and concise editorial hook first, followed by the map support sentence and the primary map CTA. Place the compact representative photograph immediately after the CTA and before the longer editorial/discovery content. Keep its height restrained so it does not dominate the first scroll or push useful content unnecessarily far down.
- Use responsive CSS/layout ordering rather than duplicating the image or creating separate desktop/mobile copies. The same image, source metadata, credit, and alt text must serve both layouts.
- The exact amount visible in the first viewport will vary by device and text length. Do not promise that the whole photograph is visible without scrolling; prioritize a readable opening, a discoverable CTA, and an early, clearly associated image.
- Provide intrinsic width and height or an equivalent stable aspect ratio so the image does not cause layout shifts while loading.
- **Show the complete photograph by default.** Do not crop a representative landmark image merely to fill a fixed-ratio frame. Preserve the source image's natural aspect ratio with responsive width and automatic height (or an equivalent non-cropping presentation). Use `object-fit: contain` where a bounded media frame is required; any surrounding empty space should blend naturally with the page background.
- Do not use fixed hero-image aspect ratios or maximum heights that cut off important parts of the subject, especially on mobile. A slightly taller image is preferable to cropping a tower, facade, bridge, skyline feature, or other defining element.
- Use responsive sizing and an appropriate thumbnail/variant rather than requesting an unnecessarily large original file.
- Lazy-load images that are below the fold. Do not lazy-load the image when it is deliberately the page's likely Largest Contentful Paint (LCP) element; in that case, prioritize it appropriately without delaying the primary content.
- Image loading must never block server-rendered text, metadata, canonical/hreflang output, or the map CTA. If the external image fails, the page must remain complete and usable; hide the failed media or show a neutral fallback without broken-image UI.
- Do not add client-side JavaScript, a third-party widget, or a new runtime dependency just to display a photograph.

SEO and performance principles:
- Adding a photograph does not by itself guarantee better rankings. Its value is relevance, accessibility, context, and a better visitor experience; it may also make the page eligible to appear in image search when the image is crawlable and properly described.
- Write descriptive alt text for informative images. Do not stuff it with keywords. Use empty alt text only when an image is genuinely decorative and conveys no additional information.
- Keep the page fast and stable. Monitor image transfer size, loading behavior, LCP, and layout shift; an external image host is an additional dependency and its availability/performance is not controlled by Europe Explorer.
- Do not create a large gallery merely to add more images. One strong, relevant photograph is preferable to several weak or repetitive images.

The initial Wikimedia hotlinking approach is an operational convenience, not a permanent architectural requirement. Keep image source and license metadata separate from presentation so that a future approved user-submitted or Europe Explorer-owned photograph can replace an external image without redesigning the landing page. User-submitted images require review and explicit permission for the intended use before publication.

## 5. Geographic destination discovery network

The destination network is a continuously recalculated geographic index of published landing pages. Its purpose is to help visitors move from one real destination to the next while the catalogue grows from major cities and landmarks into more detailed local coverage.

The network is generated before page delivery and stored as version-controlled project data. Never calculate distances, search for neighbours, or infer relationships during an HTTP request.

### 5.1 Every landing page is an individual destination

Each landing page represents one destination with its own verified representative coordinates. A large city may therefore have several distinct destination records and pages for its most important places.

A major city may have separate pages for its central area and for distinct, significant landmarks or districts. Each such page is an independent destination in the network. The same principle applies across all countries and cities: a city does not need to be represented by only one page, and creating a landmark page must not be collapsed into the parent city's coordinates.

Use the coordinates of the actual subject represented by each page. Do not substitute the city-centre coordinates for a landmark, or the map viewport centre for the destination's representative point. Parent/administrative relationships may be stored for breadcrumbs and editorial context, but they do not influence geographic ranking.

### 5.2 Exactly eight nearest destinations — no final distance cutoff or country boundary

For every eligible destination, select the **eight geographically nearest other eligible destinations in the entire Europe Explorer registry**. Candidate discovery is optimized with progressively expanding spatial-grid annuli; these radii are an implementation detail, not a product distance limit.

The generator starts with the configured radii (30, 50, 70, 100, 150 km by default), then expands by the configured growth factor. Each expansion visits only grid cells not previously visited for that source page. Candidates discovered earlier remain cached, including candidates whose exact distance is still outside the current radius. Their Haversine distance is calculated only once per source-to-destination pair and they become eligible when the exact distance falls within a later radius.

The rule is strict:
- no final product distance cutoff is applied; configured search radii only control progressive candidate discovery and must not truncate the global result;
- national, regional, administrative, and other borders do not restrict candidates;
- candidates are ranked only by straight-line Haversine distance between their verified representative coordinates;
- the current destination is excluded;
- duplicate targets are excluded;
- ties are resolved deterministically, using the stable destination ID after exact distance;
- where at least eight eligible destinations exist, show exactly eight; where fewer than eight exist, show all available eligible destinations.

Do not boost, pin, suppress, or reorder a destination because it is in the same city, shares a parent, has a higher significance tier, belongs to a preferred destination type, or has a manually declared editorial relationship. The eight-place list is geographic, not a relevance ranking or a manually curated recommendation list.

Display distances may be rounded to whole kilometres using standard mathematical rounding, but ranking must use the unrounded calculated distance.

### 5.3 The network becomes more local as coverage grows

The network must adapt automatically as new destination pages are added.

During an early rollout in any area, a destination page may show other nearby pages plus more distant eligible destinations elsewhere in Europe because the registry is still sparse.

When a closer destination is added and becomes eligible, the generator recalculates the entire network. The new destination enters every nearest-eight list where it qualifies and displaces the previous eighth-place candidate. It may disappear from a more distant page's list while remaining on pages for which it is still among the eight nearest.

As coverage grows around a destination, its list naturally becomes more local. Nearby towns, landmarks, and cultural destinations progressively replace distant major cities. Early broad links are temporary consequences of sparse coverage, not permanent editorial choices.

Every registry change that affects eligible destinations or their coordinates must trigger a full deterministic regeneration. Recompute relationships for **all** eligible source destinations, not only the newly added page. Commit the regenerated output together with the registry change so that existing pages receive the updated lists.

### 5.4 Eligibility, locales, and publication

Only destinations with `record_status: active` and `publication_status: source_implemented` or `published` participate, provided their registered source file exists and their locale is implemented. The full application release must include those routes so generated links resolve. `deployment_verified` and indexing state remain separate evidence fields: do not mark them verified from source presence, generation, or a successful CI build.

For each source page and locale:
- include only targets whose route source is implemented and whose supported-language list includes the same locale;
- exclude the source page itself;
- exclude duplicate target IDs;
- return the nearest eligible targets in the same global distance order;
- stop expanding that locale as soon as its eight nearest targets are known; stop the source-page search when all of its locales are complete.

If a configured technical maximum is reached while a locale still has fewer than eight results, scan the remaining registry for that locale as a correctness fallback. A technical radius must never cause the generator to omit a farther eligible destination.

A large city may have four or five major destination pages; a city with a richer set of essential landmarks may have more. Do not impose a universal cap on the number of pages belonging to one city. For example, the existing six Rome destinations may remain if each has a distinct editorial purpose. The network's eight-link limit applies to each page's outgoing discovery list, not to the number of pages a city may have.

The nearest-eight graph provides natural stepping stones across Europe as coverage expands. However, geographic nearest-neighbour selection alone is not a mathematical guarantee that every possible destination is reachable from every other destination. Do not violate the strict eight-nearest rule to force a distant link; if network analysis reveals disconnected groups, report that as a separate coverage/navigation issue.

### 5.5 Runtime and generated output

Generate the complete network in a deterministic build/content-generation step and store the result as version-controlled data. Public page requests only read the precomputed relationships; they must not calculate distances or discover neighbours at runtime.

The generator must:
- process every eligible destination in the registry;
- use the same eight-nearest global rule for every destination;
- recalculate all source lists after a relevant registry change;
- expand through configured spatial-grid annuli while visiting each cell at most once per source page;
- retain candidates discovered in earlier cells and calculate each source-to-destination Haversine distance at most once;
- stop each locale independently after eight results and stop a source page when all its locales are complete;
- use a full-registry fallback for any locale still short of eight after the configured maximum radius;
- preserve locale availability and valid published routes;
- sort by exact Haversine distance, with a deterministic tie-break;
- produce stable output for unchanged inputs;
- fail clearly on invalid coordinates, duplicate IDs/routes, or invalid registry references.

Manual includes, exclusions, pinned order, parent-child priority, destination-type weighting, editorial relevance scoring, and any final distance cutoff must not alter the nearest-eight selection. If a separate editorial relationship is ever needed, it must be presented separately from this strictly geographic eight-place list and must not be mixed into it.

### Global nearest-eight destination card photography

The global Europe-wide nearest-eight section uses the same image-led destination-card presentation defined in section 3.9. This is a presentation layer only; the geographic selection and generated relationship data remain unchanged.

- The shared renderer is `seo-pages/_lib/destination-discovery.js`. It looks up each target destination by its stable registry ID in the generated index `data/geography/destination-photos.json`.
- The photo index is generated by `scripts/geography/generate-destination-photos.mjs` from the target landing page's existing `PHOTO` metadata. It must not become a second manually curated photo catalogue and must never be edited by hand.
- An eligible record must contain the exact image URL (`src`), original Wikimedia Commons file-description page (`filePage`), credited creator (`author`), explicit reusable license (`license`), and license URL (`licenseUrl`). Incomplete or unverified records are excluded from the generated index.
- The thumbnail appears on the right side of its destination card. The visible attribution is rendered immediately below the card and links to the original file page and license. Use `alt=""` when the adjacent destination name already identifies the link, plus lazy loading and asynchronous decoding for these below-the-fold thumbnails.
- The whole destination card remains one localized, server-rendered anchor. The attribution links are separate, clearly identified source/licence links and must not interfere with the card's destination link.
- If no complete reusable photo record exists for a target ID, render the normal text-only card. Do not invent a fallback, display an empty frame, or remove the valid destination link.
- When a destination's source `PHOTO` metadata changes, regenerate and verify the index with `npm run geography:photos:generate` and `npm run geography:photos:check`. The normal `npm run build` runs the generator before Vite builds; `npm run test:geography` checks the committed index against eligible source metadata.
- This index does not determine destination eligibility or ordering. Do not change discovery scope, locale filtering, relation shards, spatial/source-impact indexes, representative coordinates, Haversine ranking, or map data as part of photo-index maintenance.


## 6. Localization requirements

Every published destination page must have a complete version in all seven supported languages:
- cs — Czech
- de — German
- en — English
- es — Spanish
- fr — French
- it — Italian
- nl — Dutch

Localize:
- SEO title and meta description;
- H1 and editorial headline;
- complete introductory text;
- map support sentence for the applicable coverage state;
- CTA;
- nearby/related section heading and link labels where needed;
- Open Graph title and description;
- structured-data description where applicable;
- accessible labels and image alt text where applicable.

Localization is editorial, not mechanical translation. Preserve factual accuracy, local naming conventions, natural phrasing, and the intended emotional effect. A good translation should read as if it had been written for that language.

Do not publish empty or machine-placeholder language variants as if they were complete.

## 7. SEO and technical requirements

The existing technical SEO requirements remain in force:

- Each language version must have its own stable, indexable URL.
- Each page must declare the correct HTML lang attribute.
- Provide a self-referencing canonical URL for each localized page.
- Add reciprocal hreflang links for all available language versions, including an appropriate x-default where the routing strategy supports it.
- Localize title, meta description, Open Graph metadata, and structured data.
- Use appropriate destination structured data (normally City / Place where supported by verified facts).
- Include a page in the XML sitemap only when it is live and returns a successful indexable response.
- Preserve the existing route convention: `/{lang}/places/{country-slug}/{destination-slug}`, unless a separate routing decision is explicitly approved.
- Keep redirects from legacy routes correct and avoid duplicate indexable URLs.

### Crawlability and server-rendered HTML — mandatory

Every public destination landing page must be accessible to search engines as a complete, meaningful HTML document. Search engines and visitors must not need to execute client-side JavaScript, wait for hydration, load the interactive map, or call a browser-side API before the page's main content becomes available.

Requirements:
- Render the page on the server (using the existing server-rendered Pages Functions approach or an equivalent reliable server-side/static HTML approach).
- The initial HTTP response must contain the actual destination H1, editorial headline, full introductory text, map support sentence, primary CTA, nearby/related destination headings and links, page title, meta description, canonical, hreflang, and structured data.
- Do not return an empty application shell that fills the page only after JavaScript runs.
- Do not load the editorial text, destination links, or essential metadata exclusively through client-side fetch requests.
- Use semantic HTML: one clear primary H1, meaningful section headings in logical order, paragraphs for editorial copy, and ordinary anchor elements with real `href` values for navigation.
- The map CTA and every nearby/related destination link must be crawlable HTML links. Do not implement essential navigation only with click handlers, buttons without URLs, or JavaScript routing that has no crawlable anchor destination.
- Keep important content visible in the rendered document. Do not hide SEO text, links, or headings solely to manipulate search rankings or make content available only to bots.
- The page must remain useful if JavaScript is disabled or fails. Nonessential interactive enhancements may use JavaScript, but the editorial content and navigation must still work.
- Do not require the interactive map bundle, map tiles, map database, or map initialization to finish before the landing-page content can render.
- Ensure Googlebot is not blocked from the page or essential rendering resources by robots rules, authentication, firewall rules, or accidental noindex directives.
- Return a successful HTTP status for published pages. Use correct redirects for retired routes and avoid redirect chains and soft-404 behavior.
- Keep canonical URLs, hreflang targets, sitemap URLs, and actual rendered page URLs consistent. Only include published, indexable, successful pages in the sitemap.
- Structured data must describe the same destination and factual information that visitors can see on the page. Do not add hidden or unsupported claims to JSON-LD.
- Treat Google's mobile crawler as the primary rendering perspective: responsive CSS must preserve the same substantive content and links on mobile and desktop. Do not serve materially different SEO content by device or user agent.

### Crawlability acceptance checks

Before a destination is approved:
1. Request its public URL and inspect the raw HTML response (for example with `curl` or the deployment's equivalent). Confirm that the complete editorial text, CTA link, nearby links, title, description, canonical, hreflang, and JSON-LD are already present without running JavaScript.
2. Check the rendered page at a narrow mobile viewport and at desktop width. The content and crawlable links must be equivalent; only layout may change.
3. Verify that every internal destination link is a normal, valid URL and returns the intended published page.
4. Verify HTTP status, robots directives, canonical target, hreflang reciprocity, and sitemap inclusion.
5. Where available, use Google Search Console URL Inspection / live test after deployment to confirm that Google can fetch and render the page and sees the intended content. A successful HTML response alone does not guarantee indexing or ranking.

The map remains a separate application. Landing-page rendering must not wait for, embed, or modify the map application. A normal HTML link may send the visitor to the existing map deep link.

### Existing map deep-link contract — preserve unchanged

The primary CTA must link to the Europe Explorer application with a validated deep link that sets the correct country, destination coordinates, zoom level, and interface language.

The existing application deep-link parameters are:
- `view=map`
- `country`
- `lat`
- `lon`
- `zoom`
- `lang`

The app validates supported countries and coordinates and clamps zoom to its supported range. **This contract is documented here to preserve compatibility; it is not an invitation to change the map application or its deep-link implementation.**

### Map framing guidance for landing-page links

- Do not default to a whole-country or unhelpful whole-city overview.
- Choose a meaningful visitor-facing focal point, normally the historic centre or principal landmark.
- Frame the map so visitors can recognize the key place while retaining nearby streets and useful context.
- Avoid both extremes: a city-wide view that makes visitors hunt for attractions and a close-up that shows only one square or monument.
- Use zoom **17** as the existing České Budějovice reference baseline, not a universal fixed zoom.
- Choose and verify suitable coordinates and zoom for each destination.
- The current map app must continue to preserve its intended deep-link centre and zoom. Do not alter its state handling as part of landing-page work.

## 8. Responsive visual and UX requirements

The landing page must feel like a native Europe Explorer experience on both desktop and mobile.

### 8.1 Desktop

- Use the shared page frame and consistent navigation.
- Give the editorial introduction comfortable line length and clear visual hierarchy.
- Use whitespace to distinguish the destination introduction, map CTA, and nearby destinations.
- Nearby destinations may use a compact multi-column layout or grid when that improves scanning.
- Avoid oversized content blocks, excessive card decoration, or a layout that resembles a long article.

### 8.2 Mobile

- Use a single-column reading flow.
- Keep the breadcrumb, destination identity, concise hero lead, map-support sentence, and primary CTA together in that order.
- Place the CTA immediately after the map-support sentence; do not make visitors scroll past unrelated content to find it.
- Place the complete representative photograph directly after the CTA. Preserve its natural aspect ratio and do not crop the defining landmark.
- Place the longer editorial story below the photograph. Do not force the full long-form story into the compact hero.
- Present related destinations below the story as a readable single-column list or a compact responsive layout.
- Ensure touch targets, text contrast, spacing, and navigation remain accessible.
- The shared header and footer must work on narrow screens without horizontal overflow.

### 8.3 Shared visual language

- Reuse the Europe Explorer dark/navy and amber identity and existing design conventions.
- Maintain consistent header, menu, typography, buttons, and footer across destination pages.
- Use destination imagery only when it genuinely improves the page and the source and usage rights are suitable.
- Do not introduce a separate visual identity for the Bruchsal pilot or any later destination.

## 9. Editorial quality and verification

Every destination must have an original editorial identity. Do not mass-produce pages by replacing only the city name in a generic paragraph.

Before publication, verify:
- the destination name, type, location, and coordinates;
- the historical, cultural, architectural, geographical, and other claims in the text;
- the relevance and factual accuracy of the editorial headline;
- the map coverage state and support sentence;
- the CTA's existing map deep link and the actual destination framing;
- every nearby/related destination link and every displayed distance;
- all seven localized versions;
- metadata, canonical URLs, hreflang, structured data, and sitemap entries;
- desktop and mobile layout;
- shared header, menu, language switcher, and footer;
- absence of postal codes, internal IDs, database details, and unapproved map changes.

## 10. Plzeň — current structural and visual reference

The approved Plzeň landing page is the current reference for the destination hero, representative landmark photograph, editorial story placement, and Europe-wide related-destination discovery.

Its approved content flow is:
1. localized breadcrumb with country and actual region context;
2. short destination kicker/headline and canonical H1;
3. concise localized hero lead;
4. map-support sentence that reflects actual coverage;
5. one prominent map CTA;
6. one representative photograph, shown in full with its credit and license;
7. a longer, destination-specific editorial story below the hero;
8. a related-destination section with a Europe-wide main heading, a smaller actual-region label, curated destination cards, and a link back to the real region page.

Desktop uses a two-column text-and-photo hero where space allows. Mobile stacks the text and CTA first, then the photograph. The longer story and discovery network follow below. The full photograph is shown without automatic cropping by default.

Plzeň is the structural and visual reference, not boilerplate. Preserve destination-specific editorial choices and adapt the layout when the subject or image requires it.

## 11. Bruchsal — editorial quality benchmark

Bruchsal remains the editorial quality benchmark for original, engaging, researched destination storytelling. Its text is a model of depth and narrative quality, not a mandatory layout or reusable template.

Every destination needs its own original short hero lead and longer story. Do not copy the Bruchsal wording or force the same narrative structure onto unrelated places.

## 12. Existing technical references

The existing České Budějovice and Brno pages remain technical references for route structure, server-rendered HTML, localized metadata, canonical and hreflang handling, structured data, language switching, and map deep links.

Preserve working technical behavior unless a separate change is explicitly approved.

## 12. Publication checklist

- [ ] The page uses the shared Europe Explorer landing-page frame, rendered in the initial server response.\n- [ ] The raw HTML response contains all essential editorial content, metadata, structured data, CTA, and nearby destination links without requiring client-side JavaScript.\n- [ ] The CTA and nearby destination navigation use crawlable anchor elements with real href values.\n- [ ] Googlebot can fetch the page and its essential resources; status, robots directives, canonical, hreflang, and sitemap are correct.\n- [ ] The page remains substantively equivalent and useful with JavaScript disabled and on Google's mobile crawler.
- [ ] The destination has a clear H1 and an original, distinctive editorial headline.
- [ ] The concise hero lead establishes the destination quickly; the longer story below the photograph adds original, verified depth without repeating the lead.
- [ ] The longer story reaches the Bruchsal quality benchmark: engaging, factual, specific, and proportionate to the destination.
- [ ] The page is not a long article, attraction catalogue, or database dump.
- [ ] The map support sentence accurately reflects actual map coverage.
- [ ] Exactly one primary map CTA is present and follows the map support sentence.
- [ ] The CTA uses the existing validated map deep link; no map implementation was changed.
- [ ] The related-destination section uses a localized Europe-wide main heading while retaining the actual region as a smaller contextual label and a working region-page link.
- [ ] The discovery section contains exactly the eight nearest other eligible destinations, or all available destinations if fewer than eight exist.
- [ ] Selection is global and cross-border, with no maximum distance, radius, relevance weighting, parent boost, or manual ordering.
- [ ] Every link points to a published landing page in the same locale; displayed distances are calculated from verified representative coordinates.
- [ ] Relationships are precomputed for the full eligible registry, deterministic, and stored as static project data.
- [ ] Adding a destination recalculates every eligible source list and can displace the former eighth-nearest destination.
- [ ] All seven language versions are complete and naturally written.
- [ ] Canonical, hreflang, metadata, structured data, redirects, and sitemap are correct.
- [ ] Desktop and mobile layouts are checked.
- [ ] The mobile hero order is breadcrumb, destination identity, concise lead, map support, primary CTA, and complete photograph; the longer story follows below.
- [ ] The representative photograph preserves its natural aspect ratio and is not cropped by fixed dimensions or object-fit: cover.
- [ ] Shared navigation and footer are consistent.
- [ ] No postal codes, internal identifiers, or internal data structures appear in public copy.
- [ ] The interactive map, its data, and its behavior remain untouched.


## 13. Scalable destination registry and direct publishing workflow

The geographic destination registry must remain open-ended and data-driven. It is a living catalogue, not a fixed list of destinations and not a hard-coded set of cities or tiers.

### 13.1 No fixed destination ceiling

- Do not impose a technical maximum on the number of registered destinations, countries, destination types, or entries within a significance tier.
- Do not hard-code the current list of destinations, countries, or tiers into the relationship generator.
- Adding a destination must be a data operation, not a code change to the generator.
- The registry must support gradual additions as well as future bulk imports and bulk updates (for example, dozens or hundreds of destinations in one batch).
- Use stable destination IDs so names, slugs, editorial priorities, coordinates, or publication states can change without creating accidental duplicates or breaking relationships.
- Keep the registry separate from the map database. Being present in the map does not automatically make a place an SEO destination; being absent from the SEO registry does not remove a place from the map.
- Tiers and editorial priorities are mutable classification metadata, not technical permissions or eligibility gates. The project may add, remove, rename, or redefine tiers as its strategy and visitor interests evolve.

### 13.2 Lightweight lifecycle — no mandatory approval queue

The registry may record a proposed destination as a candidate, but candidate status must not become a mandatory waiting or approval stage for work that has already been commissioned.

For a direct user request to create a destination page, the normal workflow should proceed without an artificial editorial queue:

1. Create or update the destination record in the registry.
2. Prepare and verify the destination content and all supported language versions.
3. Build the landing page and required SEO metadata.
4. Validate the page and its links.
5. Publish it when the release controller allows the validated page into a release.
6. Regenerate geographic relationships so the new destination can be linked from relevant existing pages as well as linking to relevant existing destinations.
7. Update the sitemap from the actual published, indexable URLs.

A candidate is an optional planning state, not a prerequisite. A destination can move directly into active production when requested. Publication state must remain distinct from significance tier: a change in tier must never, by itself, unpublish a page.

### 13.3 Reversible changes and history

The registry must support adding, editing, reclassifying, pausing, restoring, and archiving destinations without destructive restructuring. Preserve stable IDs and a version-controlled change history. Pausing or archiving a destination removes it from newly generated active relationships as appropriate, but must not silently delete its published page, change its URL, or remove it from the sitemap. Any retirement, redirect, or noindex decision requires an explicit separate decision.

### 13.4 Bulk operations

Plan for safe bulk import and maintenance from the beginning:
- import multiple destinations from structured CSV or JSON;
- validate required fields and coordinates before accepting records;
- match existing stable IDs and detect likely duplicates before creating new records;
- report invalid or conflicting rows without silently discarding them;
- support bulk changes to tier, status, localized names, and other metadata;
- regenerate relationships deterministically after a successful batch.

The system must not require one source-code edit or one hand-built page implementation per new destination.

## 14. Quality-first publication cadence and Google Search safeguards

Production capacity and publication cadence are separate. The project may prepare many destinations in advance, but only fully validated pages should enter a public release. The speed at which content can be generated must not force the speed at which it is published.

### 14.1 Editorial quality is the primary safeguard

AI assistance is permitted, but the origin of the text is not a substitute for quality review. Pages must be created for visitors, not primarily to manipulate search rankings. Do not publish large numbers of thin, repetitive, templated, or lightly altered pages.

Every destination must offer meaningful, destination-specific value. Depending on the place, this can include researched local history, architecture, people, events, cultural traditions, geography, significant nearby heritage, and useful context that helps visitors understand and explore the destination. Do not inflate word counts with generic prose. Do not treat seven language versions as seven separate opportunities to repeat low-value text: each version must be a complete, accurate, natural localization for its audience.

Before release, verify factual claims against reliable sources, ensure the editorial content is distinctive, check that related places are genuinely relevant, and confirm that the page provides a useful experience beyond its search snippet.

### 14.2 Initial release target — not a Google safety threshold

Use an initial operational target of **up to 10 new destinations per day**, with all seven supported language versions prepared and validated for each destination. This corresponds to up to **70 localized page URLs per day** when all seven versions are ready.

This is a starting project setting for controlled rollout, not a Google-approved limit, guaranteed safe threshold, or requirement to publish every day. It may be reduced, paused, or increased based on editorial capacity, technical health, crawl behaviour, indexing trends, and observed search performance.

Do not publish an incomplete language version merely to meet the daily target. If a destination is ready in fewer than all seven languages, follow the project's explicit localization and hreflang policy; do not create empty, placeholder, or misleading alternate pages.

### 14.3 Separate preparation, release, sitemap, and indexing

Treat these as distinct stages:
- **Preparation:** destinations and all language variants can be researched, written, translated, and validated ahead of publication.
- **Release:** a controlled release process publishes only pages that pass editorial and technical checks.
- **Sitemap:** include only URLs that are actually live, canonical, indexable, and return a successful response. Update the sitemap as part of the release process to reflect the real published state.
- **Discovery and indexing:** Google decides when and whether to crawl and index submitted or discovered URLs. Sitemap inclusion is a discovery hint, not a command or guarantee of indexing.

Do not repeatedly resubmit unchanged sitemaps or use indexing requests as a substitute for useful content and crawlable site architecture.

### 14.4 Adaptive release controller

The release mechanism must be configurable rather than built around a permanent fixed daily quota. It should support:
- a configurable maximum number of new destinations per release/day;
- pausing and resuming releases;
- holding pages that fail validation;
- releasing a smaller batch when technical or editorial signals require caution;
- increasing the batch size only after reviewing evidence;
- recording what was released and when, so Search Console and site changes can be compared.

The release controller must not change editorial content, canonical URLs, language relationships, or destination data merely to satisfy a quota.

### 14.5 Monitoring and response

Review Google Search Console and server/deployment signals regularly, including:
- submitted and discovered URLs compared with indexed URLs;
- crawl activity and crawl response status;
- 'Crawled - currently not indexed' and other relevant Page Indexing reasons;
- impressions, clicks, and query performance over time;
- HTTP errors, especially 5xx and 429 responses;
- canonical selection, duplicate URL, robots, and hreflang issues;
- whether Googlebot can fetch the server-rendered page and its essential resources.

Interpret these signals over a suitable time window; do not react to normal indexing delays as if they were a penalty. If errors, crawl strain, or a sustained deterioration in indexing or content performance appears, pause or reduce releases, investigate the cause, and resume or increase only when the evidence supports it. Do not assume that a particular daily page count is inherently safe or unsafe.

### 14.6 No promise of indexing or ranking

A successful deployment, a valid sitemap entry, and a successful fetch do not guarantee that Google will index or rank a page. Project reporting must distinguish clearly between published, crawlable, discovered, indexed, and ranking URLs. Never describe a page as indexed merely because it is live or included in the sitemap.


## 15. AI assistant operating procedure — repository discovery and safe implementation

This section is an operational instruction for anyone continuing Europe Explorer landing-page and geographic-network work. Discover the current repository state before changing it; do not rely solely on remembered chat context or old implementation notes.

### 15.1 Repository and source of truth

- Main repository: `Wildwavestylez/EuropeExplorer`.
- Default working branch: `main`.
- This document is the editorial, architecture-boundary, and operating standard for destination landing pages.
- Read this document and `data/geography/README.md` before changing destination or geographic-network behavior.
- Fetch the current registry, schema, rules, generator, tests, package scripts, generated output, page-rendering helpers, and workflow before implementation.
- A source commit or green build does not prove public deployment or Google indexing.

### 15.2 Geographic network — authoritative model

The editable destination registry is `data/geography/registry.json`. Its schema is `data/geography/registry.schema.json`. The generator is `scripts/geography/generate-relations.mjs`, its tests are under `tests/geography/`, and generated output is stored in the repository's configured relationship data files.

The approved product rule is defined in section 5 and `data/geography/README.md`:

- every landing page is an independent destination with its own representative coordinates;
- every eligible destination links to exactly eight nearest other eligible destinations globally, or all available destinations if fewer than eight exist;
- there is no final product distance cutoff; configured progressive radii are only a search optimization and are backed by a full-registry fallback;
- borders do not restrict candidates;
- exact Haversine distance alone determines ranking, with stable destination ID as deterministic tie-break;
- no manual include/exclude/pin, parent-child priority, destination type, significance tier, or relevance score may change the nearest-eight list;
- every relevant registry/coordinate change triggers full-network regeneration;
- each locale may link only to real published targets in that same locale;
- page requests read precomputed output and never calculate neighbours.

A large city may have several individual destination pages. The eight-link limit applies to each page's discovery list, not to the number of pages in a city. As more local destinations are added, they naturally displace more distant entries from the nearest-eight lists.

### 15.3 Required workflow when adding or updating a destination

1. Search the registry by canonical name, aliases, route, and likely stable ID. Reuse an existing ID; never create a duplicate.
2. Verify the destination identity, country, type, route, source file, and actual localized page implementations.
3. Verify representative coordinates for the exact subject of the page. A landmark page must use the landmark's coordinates, not automatically the city centre or map viewport centre.
4. Update the registry with stable ID, canonical route, source file, coordinates, lifecycle/publication state, supported locales, and any hierarchy metadata. Parent metadata is for navigation/context and must not affect nearest-neighbour ranking.
5. Validate the registry schema, unique IDs/routes, coordinate ranges, and source/route existence.
6. Run the full relationship generator. Do not use a pilot-only generation path or regenerate only the new source destination.
7. Inspect the new destination's nearest-eight list and the reverse impact on existing destinations. Confirm that the new destination enters every list where it is among the eight nearest and displaces the former eighth entry where appropriate.
8. Verify locale filtering, self-link exclusion, duplicate prevention, exact-distance ordering, and deterministic tie-breaking.
9. Confirm that all public destination pages read the current generated output rather than stale hard-coded lists.
10. After deployment, verify the new page and at least one existing page whose list should have changed. Report source implementation, build, deployment, full regeneration, and visible public links as separate states.

The current generator includes active `source_implemented` and `published` destinations whose source files exist; each locale is filtered independently. The application release must deploy the corresponding route sources together with the generated network. Do not treat source implementation or a successful local/CI build as independent proof of production deployment or indexing. Keep `deployment_verified` and publication metadata accurate.

### 15.4 Full-network regeneration and tests

The implementation must expose one normal full-network generation path. A registry or coordinate change must recalculate relationships for every eligible destination and update the generated output. Pilot-only output must not be used as the production network.

Keep the geographic test suite compact: each test must protect a distinct, important invariant, not duplicate an existing assertion. The focused generator tests should collectively cover:
- Haversine calculations, exact-distance ranking, and deterministic ID tie-breaking;
- global nearest-eight selection across borders, including fewer than eight available targets;
- locale filtering and self-link exclusion;
- eligibility and registry validation;
- full-network regeneration and displacement of a former eighth-place target by a new closer destination;
- progressive expansion, including retention of a candidate first discovered by a bounding-box cell before its exact distance enters the radius;
- antimeridian handling.

Do not create city-specific copies of these shared generator tests or add a new test merely to restate a behavior already covered. Keep page-rendering contract tests separate from generator tests.

Do not weaken tests to obtain a green workflow. Inspect the actual current workflow and verify the exact commit's test and build results.

### 15.5 Connectivity is a separate diagnostic

The nearest-eight network is intended to provide natural stepping stones across Europe as coverage grows. However, a directed nearest-neighbour graph is not mathematically guaranteed to be fully connected.

If a graph analysis finds disconnected components, report the issue separately. Do not add a distant ninth link, manual bridge, or relevance override to the strict eight-nearest list. Any additional global navigation mechanism would require a separate product decision and must remain distinct from the nearest-eight discovery section.

### 15.6 Status and reporting

Do not claim the approved model is active until the generator, configuration, tests, generated output, and all public page renderers have been brought into alignment and verified. Until then, describe it as the approved target specification and identify legacy pilot/radius behavior that remains in code.

At completion, report:
- files changed and commit identifiers;
- whether full-network generation ran;
- whether tests and build passed for the exact commit;
- whether public deployment was independently checked;
- whether the new destination appears on affected existing pages;
- any remaining implementation or connectivity limitations.

Never claim deployment, visible public links, or Google indexing without checking that exact state.

## 12. Automated destination-page contract

The shared destination contract is executable and lives in `tests/geography/destination-page-contract.mjs`. It is the single source of truth for the current page-level SSR checks and the list of pages already migrated to the current standard.

- A page is added to `CURRENT_DESTINATION_PAGES` only after all seven localized server-rendered variants satisfy the contract.
- The contract checks rendered HTML rather than matching incidental source-code formatting. It covers localized document language, title and description, canonical and hreflang, Open Graph metadata, one H1, hero structure, map-support copy, one existing map deep-link CTA, a credited representative image, editorial story, structured data, and destination-specific map coordinates.
- Shared requirements belong in the contract helper and must be changed once. Do not add a separate near-duplicate test for each city.
- Destination-specific facts (coordinates, route, name, image attribution, and unique editorial content) remain destination data and may have focused factual tests where they cannot be validated generically.
- Existing pages not yet listed remain legacy pages. They are not silently treated as compliant; migrate them to the current presentation contract before adding them to the registry.

This test contract is the migration guardrail. It does not itself replace duplicated page templates. The next implementation step is to move shared HTML/CSS/document rendering into `functions/_lib/destination-page-renderer.js` and keep each route file focused on destination data. Migrate pages in small batches, preserving their SSR output, canonical URLs, hreflang, JSON-LD, and map deep-link semantics. Do not change the interactive map application as part of this refactor.


## 3.7 Global discovery and local city clusters

A large city may have a global city hub and a separate local cluster of visitor-area pages. These are two different navigation layers and must not compete for the same global nearest-eight links.

- The city hub remains in the Europe-wide nearest-eight network.
- Its local area pages belong to a separate cluster and are excluded from the global graph both as sources and as candidates.
- The hub links to its local area pages in a dedicated local section.
- Each area page links back to the hub and to other pages in the same cluster.
- Local links are not distance-ranked, do not count toward the global eight, and must never link to an unrelated city's cluster.
- Local cluster navigation must be server-rendered, localized, crawlable, accessible, and visually distinct from global discovery.

The registry field and implementation contract are defined in [Destination discovery scopes](DESTINATION_DISCOVERY_SCOPES.md). Existing records without an explicit scope retain the global behavior. Do not infer local-cluster membership merely from `parent_id`; a destination must be explicitly assigned to the local-cluster scope.

### 3.8 Local landmark nearest-eight network

The existing global city network and local city navigation remain separate. This section adds a second, independent nearest-eight graph for landmark pages; it does not change the standard city-page workflow.

**City hub behavior**
- A city hub remains an ordinary global destination and keeps its normal Europe-wide nearest-eight section unchanged.
- The city hub renders a dedicated index of all eligible, implemented/published landmark pages assigned to that city. This index is not capped at eight.
- The landmark index appears **above** the city's global nearest-eight section and is visually/semantically distinct from it.
- Ordinary surrounding towns and cities remain ordinary global destinations. They are not members of the city's landmark group merely because they are nearby or share a postal-code range.

**Landmark-page behavior**
- A standalone landmark page belongs to a local cluster whose parent_id is the city hub. It is excluded from the global network both as a source and as a candidate.
- Landmark pages additionally share an explicit local discovery group (for example landmarks) so that separate local page types under the same city cannot accidentally mix.
- Each eligible landmark page receives up to eight nearest other eligible landmark pages from the same parent_id and the same local discovery group, using its own verified coordinates and exact Haversine distance. Use stable destination ID as the deterministic tie-break.
- Exclude self-links and duplicate targets. Filter candidates by actual route availability in the requested locale. If fewer than eight eligible peers exist, show all available peers; do not invent or pad links.
- Each page computes its own list. The relationship is directed and does not have to be reciprocal. Do not force reverse links or add a ninth link to make the graph symmetric.
- The landmark page links separately to its parent city. The parent link is not one of the eight landmark links.
- This local nearest-eight section never contributes to, replaces, or displaces any item in the city's global nearest-eight section.

**Content and quality safeguards**
- A landmark receives a standalone page only when it has distinct search/visitor intent and enough verified, unique editorial value.
- Every landmark has its own coordinates, map deep link, factual content, image/source attribution, canonical URL, hreflang, metadata, and structured data.
- Do not turn the city hub into an exhaustive article or duplicate the landmark pages' full content in its index. Use concise, useful labels and summaries.
- Keep all links server-rendered, localized, crawlable, accessible, and based on real implemented routes.

**Registry contract and implementation status**
- Keep discovery_scope: global for the city hub and discovery_scope: local_cluster for each landmark page.
- Keep parent_id pointing to the city hub. Add local_discovery_mode: nearest_eight and a stable local_discovery_group value to landmark members. Existing area-cluster members retain their current all-members local navigation behavior; do not silently convert them to nearest-eight pages.
- The local group is scoped by both parent city and group ID. A landmark from another city or another local group is never a candidate.
- The source implementation includes an isolated local generator, per-source relation shards and loader, localized server-rendered hub/member sections, and independent CI generation. The current registry has no eligible `nearest_eight` landmark records, so the real landmark graph is not yet populated. Do not mark it active until records are added, CI passes, and deployed pages are verified.

The detailed data and generation contract is defined in [Destination discovery scopes](DESTINATION_DISCOVERY_SCOPES.md).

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

