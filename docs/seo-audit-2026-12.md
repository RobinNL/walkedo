# SEO audit, December 2026

Input for the **2027 images redesign**. Audited on 22 December 2026 against
production (`https://walkedo.com`) and the code at commit `1524a89`. None of the
fixes below had been made at that point.

**Overall score: 69/100.** This is a weighted judgement, not an official metric.

| Area | Score |
|---|---|
| Crawling and indexing | 17/20 |
| Language setup (NL/EN) | 9/15 |
| Titles, headings and content | 17/25 |
| Local SEO and trust | 11/20 |
| Speed | 11/15 |
| Structured data | 4/5 |
| **Total** | **69/100** |

Method: a crawl of all 34 sitemap URLs, a read of the code, and mobile
Lighthouse on three pages.

---

## Images redesign 2027

These are the audit items that the redesign can solve directly.

### Speed baseline to beat

Mobile Lighthouse. Google's target for largest contentful paint (LCP) is 2.5s or
less. In every run below, the LCP element was the hero.

| Page | LCP | Performance | Page weight |
|---|---|---|---|
| `/nl` (run 1) | 7.0s | 72 | 5,068 KiB |
| `/nl` (run 2) | 3.6s | 90 | 4,954 KiB |
| `/nl/uitlaatservice` | 5.3s | 80 | 990 KiB |
| `/nl/opvang` | 5.5s | 80 | 1,026 KiB |

Single runs vary a lot, as `/nl` shows. Compare several runs before and after.

### Current hero images

| Page | Source in `public/images/` | Dimensions | Size |
|---|---|---|---|
| Home (video poster) | `walking-dogs-hero-poster.jpg` | 1920x1376 | 0.29 MB |
| Uitlaatservice | `uitlaatservice/walkedo-uitlaatservice.jpg` | 3433x2461 | 2.4 MB |
| Opvang | `opvang/hond-op-bank.png` | 2577x1927 | 5.0 MB |
| Dagopvang | `opvang/dagopvang.jpg` | 2000x924 | 0.60 MB |
| Northern Inuit | `inuit-dog/northern-inuit-sand.jpg` | 2560x1440 | 0.92 MB |
| Casting | `casting/film-productie.jpg` | 1400x925 | 0.12 MB |
| News | `news/news-header.jpg` | 5582x3174 | 2.2 MB |

These are source sizes. Visitors get a resized WebP, except for the home poster,
which bypasses the image optimiser. Large sources mainly make the first request
after each deploy slow.

### Checklist

- [ ] Add `fetchPriority="high"` to every hero. They use `priority`, which Next 16
      deprecates in favour of `preload`; Lighthouse reports the high-priority
      hint as missing.
- [ ] Replace the photos stored as PNG with JPEG or WebP. The ten
      `uitlaatservice/honden-*.png` files, `opvang/hond-op-bank.png` and
      `opvang/dagopvang-walkedo-arnhem.png` total about 51 MB.
- [ ] Export sources at 1920px wide at most, the largest width the site serves.
- [ ] Make the home poster smaller, with a separate mobile crop if possible.
- [ ] Reconsider the 3.2 MB autoplaying home video on mobile.
- [ ] Give new photos **new filenames**. Files in `public/` are cached for 7 days
      and optimised images for 30 days, so reusing a name can show the old photo.
- [ ] Use descriptive filenames, such as `hondenuitlaatservice-arnhem-heide.jpg`.
- [ ] Keep `sizes` on every `fill` image and update it if the layout changes.
- [ ] Write alt text in both `messages/nl.json` and `messages/en.json`, describing
      what the photo shows.
- [ ] Fix the existing alt text: `components/list/list.tsx:16` hard-codes the Dutch
      "honden poot" on English pages, and the Dutch Northern Inuit hero says
      "honden in arnhem". The paw is decorative, so `alt=""` fits best.
- [ ] Make new 1200x630 share images in `public/images/og/`. Home and
      uitlaatservice currently use the same picture.
- [ ] Photograph what the content lacks: the finished kennel, the walking
      locations, the bus, and the person who walks the dogs.

---

## All findings

### High priority

1. **The bare domain sends Google to English.** `walkedo.com/` redirects to `/en`
   when no language is sent, including for a Googlebot user agent. `walkedo.nl`
   and `hondenuitlaatservicearnhem.com` end up there too. Make Dutch the fallback
   in `src/proxy.ts` and redirect the old domains straight to `/nl`.
2. **Language tags contradict each other.** The HTML and sitemap use `nl-NL` with
   `/nl` as `x-default`. The HTTP `Link` header uses `nl` with an unprefixed
   `x-default`. Set `alternateLinks: false` in `src/i18n/routing.ts`.
3. **The main Dutch search term is underused.** The walking page title says
   "Uitlaatservice" and its H1 "Honden uitlaatservice". Use "Hondenuitlaatservice
   Arnhem" in both. The home title, "Walkedo | Hondenservice", omits Arnhem.
4. **No reviews or phone number** in the site's text or business data. Add real
   customer reviews and a phone number, and keep the Google Business Profile
   complete and matching.
5. **Hero images load slowly on mobile.** See the redesign section above.

### Medium priority

6. **Service pages are thin:** roughly 375-585 words including menu and footer.
   Add an FAQ, pick-up areas, walking locations and who walks the dogs.
7. **The sign-up page has no form or H1 in its initial HTML.** Both appear only
   after JavaScript runs, because `useSearchParams()` sits inside a `Suspense`
   without a fallback.
8. **Some descriptions do not sell.** The Dutch opvang one omits Walkedo, Arnhem
   and price. The Dutch news one is only 50 characters.
9. **Articles do not link to services.** Start with the dog language and titre
   testing posts.
10. **Content is ageing.** The newest post is from 31 December 2025, the kennel
    post still says "eind maart klaar", and a 2027 days-off post is due.

### Low priority

11. **Terms page:** the title lacks "| Walkedo", and the page repeats the opvang
    page's Service data.
12. **Image descriptions:** see the redesign checklist.
13. **Structured data:** add opening hours, phone and price range, plus breadcrumbs
    on service pages.
14. **Headings:** the menu's H3 comes before the H1, and opvang and dagopvang use
    H3 for main sections.
15. **Sitemap:** the main pages have no last-modified date.
16. **`/dagopvang` without a language** is missing from `legacyPaths` in
    `next.config.mjs`, so it can redirect to English.

### Already good

- All internal page and PDF links work, and missing pages return a 404.
- Every page has a canonical URL, a description and a share image.
- Layout shift is 0 on the tested pages. Keep it that way in the redesign.

---

## Limits

- Several URLs returned 504 during testing and then recovered. The test traffic
  may have contributed. Check the DigitalOcean logs for earlier occurrences.
- Lighthouse flagged `robots.txt` on `/nl/opvang` without giving a reason. It
  loaded normally in the later direct checks.
- No Search Console, Google Business Profile or backlink data was available, so
  rankings were not measured.
