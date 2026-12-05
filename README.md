# Fleur de Mer — webstore demo

A static storefront concept for **Fleur de Mer**, handmade polymer clay earrings from Malta. It has a home page, collection and colour listings, product pages, an about/studio page, a cart drawer, search and a demo checkout. There's no build step and no dependencies. It uses the same setup as the Malta Stone draft.

**This is a demo.** Orders aren't sent anywhere and no payment is taken. Product names, prices, sizes and the shipping thresholds are placeholders to confirm with the maker.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Layout

| Path | Contents |
| --- | --- |
| `index.html` | Page shell. Views render into `#app` |
| `css/styles.css` | All styles: palette, blobs, line-art and motion |
| `js/products.js` | `COLOURS`, `COLLECTIONS`, `STYLES` and the `PRODUCTS` catalogue |
| `js/app.js` | Views, cart, search, checkout and the hash router |
| `assets/img/` | Logo (ink and cream versions), product photos, packaging concept crops (`mb-*`) |

Routes are hash-based (`#/shop/faces`, `#/colour/emerald`, `#/p/grotto`, `#/story`, `#/checkout`), so the site runs on any static host as-is.

## Design notes

- The palette comes from the moodboard: ivory, ink, rosewine, emerald, cobalt, lagoon, tangerine, blush and gold. Each one is a "shop by colour" swatch.
- Product cards use colour-blocked corners with gold edges, like the moodboard's earring display cards. Each product sets its own accent colour.
- A continuous-line face SVG draws itself in on several pages, matching the brand's line-art earrings.
- Motion respects `prefers-reduced-motion`.
- `mb-box.jpg`, `mb-pouch.jpg`, `mb-layers.jpg` and `mb-swatches.jpg` are cropped from the inspiration moodboard and are labelled as packaging *concepts* on the site.

## Adding a product

Add an entry to `PRODUCTS` in `js/products.js` and put its photo in `assets/img/`. Photos are about 1200 px on the long edge and look best at 4:5.
