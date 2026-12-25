# كِسوة — clothing shop landing page (demo)

A fictional clothing shop in Zagazig, built as a work sample: Arabic RTL, mobile first,
plain HTML/CSS/JS, no build step, no frameworks.

Live: https://omarashrafsallam81-ship-it.github.io/clothing-demo/

## What is on the page

- **Hero** — shop name, one line about the shop, two buttons (WhatsApp, jump to products).
- **وصل حديثاً** — three latest pieces in a swipeable strip.
- **المنتجات** — 12 pieces in three sections (رجالي / حريمي / أطفال) with prices in EGP and the
  available sizes under each name. The filter chips above the grid switch sections.
- **اسأل عنه** — every card has a WhatsApp link that opens a chat with the item name and price
  already written in the message.
- **المحل** — short paragraph about the shop plus three facts.
- **مكاننا ومواعيدنا** — opening hours with today's row highlighted, a live "open now" line
  computed in Cairo time, an OpenStreetMap embed with a directions link, phone and WhatsApp,
  and a delivery / exchange note.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | all the content and markup |
| `styles.css` | the whole design (colours are CSS variables at the top) |
| `app.js` | WhatsApp links, the section filter, the open-now line |
| `fonts/` | Alexandria (headings) and IBM Plex Sans Arabic (body), self-hosted woff2, Arabic + Latin subsets |
| `img/` | photos |

## What to change per client

1. **WhatsApp number** — `201000000000` appears in `index.html` (header, hero, contact, footer,
   every product card's fallback href) and once in `app.js` (`var WA`). Replace all of them.
2. **Phone number** — `010 0000 0000` and `tel:+201000000000` in the contact block and footer.
3. **Name and title** — `كِسوة`, the `<title>`, the meta description, and the hero headline.
4. **Products** — one `<li class="card">` per piece: image, name, price, sizes, and the
   `data-item` / `data-price` values that go into the WhatsApp message. `data-cat` is
   `men`, `women` or `kids` and drives the filter.
5. **Hours** — the `HOURS` object in `app.js` (24h values, keyed 0 = Sunday … 6 = Saturday) and
   the matching rows in the hours list in `index.html`.
6. **Location** — the `bbox` and `marker` in the map iframe, and the coordinates in the
   Google Maps link, both in `index.html`.
7. **Delivery / exchange note** — the `.panel` block near the bottom.
8. **Photos** — drop replacements in `img/` with the same file names. Free photos from Pexels.

## Photos

All photos are from Pexels (free to use, no attribution required).
