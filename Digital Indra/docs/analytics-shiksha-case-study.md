# Analytics Shiksha case study

Entry: `analytics-shiksha.html`, linked from the Analytics Shiksha card in `Index.html`. The existing Apache extensionless routing also serves `/analytics-shiksha`.

## Sources

- https://www.analyticsshiksha.com/ — public desktop (1440 × 1000) and mobile (390 × 844) captures at 1.5 device pixel ratio, December 16, 2026. Full-page versions are resized to fit WebP's dimension limit. Original logo downloaded from the live header image URL.
- `assets/analytics/source.json` — captured image URLs, computed font families, selected colors and embedded video URLs for traceability.
- `assets/ad/` — the user's six original campaign concepts, each with square, portrait, story and landscape variants. Square gallery images have optimized WebP derivatives; alternate formats link to the supplied originals.
- https://www.instagram.com/analyticsshiksha/ — the public profile loaded on December 17, 2026. The Instagram-style section uses its actual profile photo, five highlight covers and twelve feed thumbnails. Ten of those feed items are Reels. All highlights and feed items link to the captured original URLs. Images are stored locally in assets/analytics/instagram, with provenance in manifest.json. The follower count is a dated snapshot. Reels play on Instagram.
- https://en.wikipedia.org/wiki/Data_analysis — overview of the data analysis process.
- https://timesofindia.indiatimes.com/education/news/deloitte-offers-free-data-analytics-internship-for-students-heres-what-you-get-to-learn-steps-to-apply-and-more/articleshow/118238202.cms — examples of student analytics tasks.
- Reddit discussions in r/dataanalysis and r/dataanalytics — public search excerpts about starting a portfolio and selecting a business problem.

The palette uses representative colours from the logo and homepage. The type sample illustrates hierarchy with example copy. White on #F78F43 and #24190F on #F78F43 have calculated contrast ratios of 2.34 and 7.34 respectively. This is a targeted contrast check, not a full site audit.

The first-person design rationale is inferred from the supplied role, artwork and website. The sitemap, wireframes, prototype, token file and SVG icons were created for this case study. The usability and A/B tests are plans. No product analytics are available.

## Behavior and validation

The component viewer pairs desktop and mobile crops from the full homepage captures. Crop offsets in the script refer to the current 16,000 pixel images. If the captures change, update the offsets as well. The page includes sticky chapter navigation, reduced-motion support, a zoomable image dialog and square/portrait/landscape campaign switching. Google Fonts has system fallbacks.

Verified with Chromium at 1440, 768, 390 and 320 CSS pixels: no horizontal document overflow, no broken populated images, all 18 campaign views load, local chapter targets resolve, dialog opens and Escape closes it, and no JavaScript page errors.
