# كِسوة — clothing shop landing page (demo)

A fictional clothing shop in Zagazig, built as a work sample: Arabic RTL, mobile first, plain
HTML/CSS/JS, no build step, no frameworks.

Live: https://omarashrafsallam81-ship-it.github.io/clothing-demo/

## What is on the page

- **Masthead** — the shop name, the sections, and a WhatsApp link.
- **Hero** — a tall photograph with a small caption, the headline, one supporting line, and two
  text links.
- **Hairline strip** — five facts in a row: pieces on the floor, size range, same-day alterations,
  three-day exchange, delivery in Zagazig.
- **المعروض** — the lookbook. Twelve pieces in an asymmetric grid (every fourth runs wide, two are
  inset), each with a hairline caption: name, price, sizes and fabric, and a WhatsApp link that
  carries the piece name and price into the message. The line above the grid filters by name,
  section and price.
- **عن المحل** — the shop, four facts, and four figures.
- **آراء** — three customer quotes.
- **المواعيد والموقع** — hours with today's row marked and a live open/closed line computed in
  Cairo time, address, phone, WhatsApp, delivery and exchange notes, and an OpenStreetMap embed.
- **Footer** — address, phone, hours, social, and the design credit.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | all the content and markup |
| `styles.css` | the whole design; colours and spacing are CSS variables at the top |
| `app.js` | WhatsApp links, the filter, the open-now line |
| `fonts/` | IBM Plex Sans Arabic, self-hosted woff2, Arabic + Latin subsets |
| `img/` | photographs |

## What to change per client

1. **WhatsApp number** — `201000000000` appears in `index.html` (masthead, hero, every piece, the
   ask block, the footer) and once in `app.js` (`var WA`). Replace all of them.
2. **Phone number** — `010 0000 0000` and `tel:+201000000000` in the contact block and footer.
3. **Name** — `كِسوة` in the `<title>`, the meta description, the masthead and the footer.
4. **Pieces** — one `<li class="item">` per piece. `data-name`, `data-cat` (`men`, `women`, `kids`)
   and `data-price` drive the filter and the WhatsApp message; the visible name, price, sizes and
   fabric are plain text in the caption.
5. **Hours** — the `HOURS` object in `app.js` (24-hour values, keyed 0 = Sunday … 6 = Saturday)
   and the matching rows in `index.html`.
6. **Location** — the `bbox` and `marker` in the map iframe and the coordinates in the Google Maps
   link, both in `index.html`.
7. **Notes** — the delivery and exchange lines in the `.notes` block.
8. **Photos** — replace files in `img/` keeping the same names (`i-hero.jpg` is the hero,
   `i-shop.jpg` the shop, `p1`–`p12` the pieces).

## Photos and fonts

All photographs are from Pexels (free to use, no attribution required). Fonts are IBM Plex Sans
Arabic from Google Fonts, self-hosted so the page needs no third-party request.
