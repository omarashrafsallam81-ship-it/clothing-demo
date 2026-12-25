# نَسَق — Gulf clothing store page (demo)

A fictional clothing store in Dubai: the Gulf-facing companion to the Zagazig page, built with the
same design language. Arabic RTL, mobile first, plain HTML/CSS/JS, no build step.

Live: https://omarashrafsallam81-ship-it.github.io/clothing-demo/gulf/

**Everything about the business is fictional.** The name نَسَق, the address on Al Wasl Road in
Jumeirah 1, the phone (04 000 0000), the WhatsApp number (971 50 000 000), the opening hours, the
prices in dirhams, the pieces, the quotes and the figures are placeholders written to show the
page. Nothing here describes a real store.

## What is on the page

- **Header** — wordmark, the sections, a search field, a saved-pieces counter and WhatsApp.
- **Hero** — a photograph, the headline, one line and a call to action.
- **Service row** — four points: delivery in Dubai, three-day exchange, same-day alterations,
  guaranteed fabrics.
- **المعروض** — eight pieces as cards with photo, name, sizes and fabric, price in dirhams, a heart
  and an order button that opens WhatsApp with the piece and price written in the message. The
  search field and the section tabs filter the grid.
- **Offer** — 15% on a first order, with a WhatsApp link for the code.
- **الورشة** — the workshop, four facts.
- **آراء** — two customer quotes.
- **المواعيد والعنوان** — hours with today's row marked and a live open/closed line, address, phone,
  WhatsApp, delivery and exchange notes, OpenStreetMap embed.
- **Footer** — address, phone, hours, social, credit.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | all the content and markup |
| `styles.css` | the design, same language as the Zagazig page |
| `app.js` | WhatsApp links, the filter, the heart counter, the open-now line |
| `../fonts/`, `../img/` | shared with the parent page, so this folder holds no assets of its own |

## What to change per client

1. **WhatsApp** — `971500000000` in `index.html` and once in `app.js` (`var WA`).
2. **Phone** — `04 000 0000` and `tel:+97140000000`.
3. **Name** — `نَسَق` in the title, the meta description, the header wordmark, the footer.
4. **Pieces** — one `<li class="card">`: `data-name`, `data-cat` (`men`, `women`), `data-price`
   drive the filter and the WhatsApp message; the visible name, sizes, fabric and price are text.
5. **Hours** — the `HOURS` object in `app.js` (24-hour, 0 = Sunday … 6 = Saturday) and the rows in
   `index.html`.
6. **Location** — the `bbox` and `marker` in the map iframe and the coordinates in the Maps link.
7. **Prices** — dirhams, shown as `1,150 د.إ` and as a bare number in `data-price`.
