# Shreeji Travels | Modern Explorer

## Build and release

Use Node 22.14 or a compatible newer release. From the repository root run `npm ci`, `npm run lint`, `npm run build`, then `npm run preview`. Development uses `npm run dev`. The preview and production build include prerendered HTML. The development server renders the React app client-side.

Cloudflare Workers Builds on main automatically builds indexable pages for https://shreejitravelss.in. Set SITE_INDEX=false to disable indexing in that build. All other Workers branches and ordinary local builds produce noindex, an empty sitemap and a crawlable robots.txt. Outside Workers set SITE_INDEX=true to generate a release. SITE_URL can override the HTTPS canonical origin. Use access controls for private previews. Run npm test with the same environment as the build. Verify the live homepage, Baddi page, robots.txt and ten sitemap entries after deployment.

After approval deploy only dist/ at the host root. Serve directory index files, redirect non-root extensionless pages to trailing slash using 301, consolidate host and HTTPS variants, and serve /404.html with HTTP 404 for unknown paths. Disable SPA fallback. Enable Brotli or gzip for text, immutable one-year caching on hashed /assets/, shorter caching with revalidation on /media/ and revalidate HTML. Site assets have stable filenames, so purge media on replacement. Preview middleware models local status handling only. Test the host separately.

## Audit and implementation

The starting site used Vite 8, React 19, Tailwind 4, Lucide, section anchors, JavaScript-only content and a WhatsApp link. No booking API, router, hosting rules, analytics tag or test suite was present. The old JavaScript theme conflicted with CSS and several source images exceeded 1 MB. Kept Vite and React, Tailwind preflight and Lucide. Removed superseded components and unused theme configuration. The build renders static routes through React DOM server and hydrates shared markup. Locally hosted DM Sans and Fraunces use the Latin WOFF2 subsets from Fontsource, with license files in public/fonts. Three font files add 114,644 bytes before transfer overhead. Shared code fits the budget so there is no additional route loading step.

Edit contacts in src/data/business.js, routes, metadata and travel content in src/data/site.js and design tokens in src/index.css. Keep corresponding copy and capacity limits in sync. Original home anchors remain. The first design references were [Black Tomato](https://www.blacktomato.com/) for destination photography, [Savaari](https://www.savaari.com/) for journey type selection and [OneNess Taxi](https://www.onenesstaxi.com/tempo-traveller) for local group travel questions. The second pass drew on [Belmond](https://www.belmond.com/en) for journey storytelling, [Blacklane](https://www.blacklane.com/en/) for early trip selection and [Audley](https://www.audleytravel.com/) for destination discovery. No external photos, competitor rates or endorsements were imported.

The original photo derivatives in public/media come from repository assets under src/assets. Traveller.jpg supplies road and social imagery, 22-seater-tempo-traveller.webp supplies van, traveller2.jpeg supplies cabin, and logo.png supplies the icon. Ladakh.jpg, Rajasthan.jpg, Mandir.jpg and chardham2.jpg supply illustrative destination images. Local Sharp conversion produced AVIF, WebP and JPEG versions. Confirm ownership and that the exterior and cabin represent the current vehicle before publication.

## Local lab comparison before adding the film

One Lighthouse 12 mobile run per production build on localhost in Chrome, using a reserved example HTTPS origin and indexing enabled for the redesigned SEO test. Results vary with hardware, caching and throttling. The default staging build intentionally fails indexability. The first redesign measurement preceded component reorganisation. The current column includes the latest typography, image sizing, hero preload and two-step enquiry. Intermediate lab runs measured performance scores of 94, 90 and 76 as image selection, font loading and CSS were tested. The current build links its stylesheet and defers layout for offscreen sections. Each column shows one run, so small differences may reflect lab variability.

| Metric | Original | First redesign | Current |
|---|---:|---:|---:|
| Performance | 58 | 98 | 94 |
| Accessibility | 92 | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO | 83 | 100 | 100 |
| LCP | 32.28 s | 2.25 s | 2.86 s |
| CLS | 0 | 0 | 0.00025 |
| Total blocking time | 645 ms | 60 ms | 73 ms |
| Lighthouse total byte weight | 9,969,923 | 701,743 | 541,898 |
| Main JS gzip via Node | 70,371 B | 67,869 B | 70,458 |
| CSS gzip via Node | 7,532 B | 4,003 B | 7,172 |

Road AVIF variants are 18,045 / 36,158 / 79,818 bytes at 640 / 1080 / 1920 pixels. The largest JPEG fallback is 320 KB. All formats combined occupy 4.48 MB across the media directory. Browsers select one variant at a time. Remaining Lighthouse opportunities include responsive image sizing, CSS render blocking and unused JavaScript. No field INP or real-user Core Web Vitals are available. Assess mobile 75th percentile LCP, CLS and INP after launch using Search Console and field data when available.

## SEO and owner checks

Each indexable URL has a distinct title and description, single H1, initial HTML, internal links, Open Graph, and a production canonical. Structured data covers Organization, WebSite, applicable Service and secondary-page BreadcrumbList. Follow [Search Essentials guidance](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [breadcrumbs](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) and [local business requirements](https://developers.google.com/search/docs/appearance/structured-data/local-business). A verified physical address is missing, so LocalBusiness rich results are deferred. No search volume or ranking assumptions. No verified public profile, reviews or social URLs supplied.

Before launch confirm the domain, contact person, secondary phone and email, approved images, service availability, itinerary restrictions, luggage limits, charges, booking and cancellation terms, privacy wording and whether quotes are free. Prices and availability are handled directly. Test the final WhatsApp handoff with the owner. Opening a message does not reserve a vehicle.

Analytics is off. After configuring consent, listen for shreeji:event and forward only the event name in event.detail to GA4. Events are quote_started, quote_completed, contact_form_submit, destination_selected, vehicle_gallery_view, whatsapp_click and phone_click. Form completion measures WhatsApp handoff only. Disable automatic outbound URL and form capture to avoid collecting message text or customer details.

After launch

- Verify Search Console ownership and Bing Webmaster Tools, submit sitemap.xml to both and inspect each canonical URL.
- Verify live status codes, image URLs, social previews and indexing. Run Google Rich Results Test and Schema Markup Validator on live pages. Local JSON parsing cannot verify eligibility.
- Claim or verify the genuine Google Business Profile, confirm service areas, photos and contact details, then add its verified link. Keep local directory citations consistent.
- Ask customers for genuine Google reviews after completed trips. Publish testimonials only with permission.
- Test physical phones, screen readers and a live owner-approved WhatsApp delivery. Recheck metrics and search queries after real traffic arrives.

## Final verification

The staging build before the film used 70,458 bytes of gzipped JavaScript. Run `npm test` after building to check the 11 HTML documents, titles, descriptions, robots directives, local assets, internal paths and JSON-LD. In production mode it also checks canonical and sitemap consistency.

Playwright exercised Chrome, Firefox and WebKit on Windows. Tested the ten linked pages across 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels and 844 × 390 landscape. No document-level horizontal overflow was detected. Checked heading counts, image decoding, 404 responses and mobile controls. Firefox revalidated the cached homepage with 304. Corrected the service image variant, mobile hero crop and WebKit date fallback during QA. Desktop and mobile screenshots are in previews/.

The shared form was exercised on the homepage with Manali prefill, a past departure, an early return and a valid 22-passenger round trip. WhatsApp navigation was intercepted and decoded locally, including a pickup containing an ampersand. Checked both tel links without placing calls. Menu and gallery Escape paths were exercised. This is a sample of the available interactions. WebKit testing does not cover every Safari or iOS device, and automated accessibility checks cannot establish full WCAG compliance.

## Ladakh destination film

The destination guide includes [Beautiful Landscape in Ladakh by Vikash Singh](https://www.pexels.com/video/beautiful-landscape-in-ladakh-17958325/) under the [Pexels license](https://www.pexels.com/license/). [Pexels confirms commercial website use](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project). The stock scenery illustrates the destination. It does not document a specific Shreeji Travels journey.

The locally hosted edit removes audio, speeds up the original pan and runs for 12 seconds. Native playback starts on request. The 720p MP4 is 2,726,769 bytes and the 540p WebM fallback is 2,728,562 bytes. Posters are extracted from the film at 640 and 1280 pixels wide (42,019 or 145,321 bytes). Keep MIME types and HTTP byte ranges enabled for seeking. No third-party player, CDN requests or active analytics were added. The optional destination_video_play event fires on play and resume.

Chrome, Firefox and WebKit tests checked for zero MP4 or WebM requests before opening the player, playback progress, Escape dismissal and Ladakh enquiry prefilling. The Lighthouse comparison above predates this feature.
