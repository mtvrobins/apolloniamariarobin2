# Sakura: demo website (3 designs)

Open `index.html` for the cover page, which shows all three homepages and all three menu pages. Use the **‹ ›** arrows on the left and right edges (or the keyboard arrow keys) to switch designs. Each design has its own **Home** page and **Menu** page, and the arrows keep you on the same kind of page.

| Design | Based on | Pages |
|---|---|---|
| 1 · Minimal Ink | white, boxed nav, large brush kanji 桜 and a seal (Omakase Yume style) | `design-1/index.html`, `design-1/menu.html` |
| 2 · Night Counter | brush logo, tracked caps nav, full-screen photo with the hours over it (Omakase SF style) | `design-2/index.html`, `design-2/menu.html` |
| 3 · Blossom Circles | centred logo, round callouts over the photo, rose band (Omakase Aruba style) | `design-3/index.html`, `design-3/menu.html` |

Every page ends with "Created by Yvis Hausen".

## Photos and information

`images/` holds Sakura's own photos (from the photos sent by the user, their TripAdvisor and Wanderlog listings), sharpened and colour-graded for the web.
To add more, drop a file into `images/` and point a `data-img="name"` slot at it. Adding `logo.png` replaces the drawn crest.

- Logo: `assets/sakura-wordmark.svg`, `assets/sakura-crest.svg` and `assets/sakura-kanji.svg` are vector traces of Sakura's own logo from their printed take-away menu (letters, the three red bars, crest and 桜). `assets/brand.js` assembles them into the lockup used on every page.
- Logo colours: pink crest `#ff0f74` with red centre `#c00000`, taken from their printed take-away menu.
- Hours (Wanderlog): Mon 18:00–22:00; Tue–Sat 12:00–14:30 and 18:00–22:00; closed Sunday.
- Rating: 4.8★ from 882 reviews (Wanderlog).
- Menu (`assets/menu-data.js`): transcribed from photos of their dine-in and take-away menus. Those photos may be older than today's prices (the user reports donburi now at £16.90), so check prices with the restaurant before going live. Edit once and all three menus update.

## Sharing the demo

Upload the whole folder (or the deploy zip) to a free static host such as Netlify Drop (app.netlify.com/drop) and rename the site, e.g. `sakura-weston.netlify.app`.
Every page carries `noindex`, so the demo stays out of search results until the restaurant approves it.
