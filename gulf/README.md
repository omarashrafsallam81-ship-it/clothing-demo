# نَسَق — Gulf clothing shop landing page (demo)

A fictional clothing shop in Dubai, built as a work sample and as the Gulf-facing companion to
the Zagazig demo. Arabic RTL, mobile first, plain HTML/CSS/JS, no build step, no frameworks.

Live: https://omarashrafsallam81-ship-it.github.io/clothing-demo/gulf/

**Everything about the business is invented.** The name نَسَق, the address on Al Wasl Road in
Jumeirah 1, the phone number (04 000 0000), the WhatsApp number (971 50 000 0000), the opening
hours, the prices in dirhams, the pieces, the customer quotes and the figures are all placeholders
written to show the page. None of it describes a real shop.

## What is on the page

- **Masthead** — the shop name, the sections, and a WhatsApp link.
- **Hero** — a tall photograph with a small caption, the headline, one supporting line, two links.
- **Hairline strip** — pieces on the floor, size range, same-day alterations, three-day exchange,
  delivery in Dubai.
- **المعروض** — twelve pieces in an asymmetric lookbook grid, each with name, price in dirhams,
  sizes and fabric, and a WhatsApp link carrying the piece name and price. The line above the grid
  filters by name, section and price.
- **عن المتجر** — the shop, four facts, four figures.
- **آراء** — three customer quotes.
- **المواعيد والموقع** — hours with today's row marked and a live open/closed line in Cairo time,
  address, phone, WhatsApp, delivery and exchange notes, OpenStreetMap embed.
- **Footer** — address, phone, hours, social, design credit.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | all the content and markup |
| `styles.css` | the design; it shares the design language of the Egyptian page |
| `app.js` | WhatsApp links, the filter, the open-now line |
| `../fonts/`, `../img/` | shared with the parent page, so this folder has no assets of its own |

## What to change per client

1. **WhatsApp number** — `971500000000` in `index.html` and once in `app.js` (`var WA`).
2. **Phone** — `04 000 0000` and `tel:+97140000000` in the contact block and footer.
3. **Name** — `نَسَق` in the `<title>`, the meta description, the masthead, the footer.
4. **Pieces** — one `<li class="item">`: `data-name`, `data-cat` (`men`, `women`, `kids`),
   `data-price` drive the filter and the WhatsApp message.
5. **Hours** — the `HOURS` object in `app.js` (24-hour, 0 = Sunday … 6 = Saturday) and the rows
   in `index.html`.
6. **Location** — the `bbox` and `marker` in the map iframe and the coordinates in the Google Maps
   link.
7. **Prices** — dirhams, shown as `1,150 د.إ` in the caption and as a bare number in `data-price`.

## Photos and fonts

Photographs are from Pexels (free to use, no attribution required). Fonts are IBM Plex Sans Arabic,
self-hosted with the parent page.
