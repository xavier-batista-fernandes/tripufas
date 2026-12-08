# Tripufas

Our travel app, published on GitHub Pages:
https://xavier-batista-fernandes.github.io/tripufas/

A single static app (no build step). The code is shared by every trip; each trip is just a data file. The interface is available in European Portuguese and English. Language, theme (system, light, dark) and resetting the checklist are in Settings (gear button); choices are saved in the browser.

| File | Purpose |
| --- | --- |
| `index.html` | Markup: header, breadcrumbs, trip list and the trip screen |
| `i18n.js` | Interface strings in Portuguese (`pt`) and English (`en`), language detection and switch |
| `core.js` | Bootstrap: theme, language button, breadcrumbs, trip list, loading `?trip=<name>` |
| `app.js` | Trip engine: days, steps, map, bookings, budget and checklist |
| `styles.css` | Styles (light and dark theme) |
| `trips/index.js` | List of trips |
| `trips/<name>.js` | Data for one trip |
| `assets/` | Logo and icons |

## Addresses

- Trip list: `/tripufas/`
- One trip: `/tripufas/?trip=acores-2027`, with sections `#itinerary`, `#bookings`, `#budget`, `#checklist`
- Old addresses keep working: `/tripufas/acores-2027/`, `?v=acores-2027` and the Portuguese section names (`#roteiro`, `#reservas`, `#orcamento`).

## Adding a trip

1. Copy `trips/acores-2027.js` to `trips/<name>.js` and change the data: `slug` (same as the file name), `title`, `start`, `end`, `people`, `countries` (ISO codes such as `PT`) and `stages`.
2. Each stage is one place (`name`, `country`, `region`, `city`) with the base where you sleep (`base.query` must be a key of `places`) and its `days`, each with its `stops`. The format of a stop is documented at the top of the data file.
3. Add the name to `trips/index.js`.
4. Push to `main`: the workflow in `.github/workflows/pages.yml` publishes the site.

Any text shown in the app can be a plain string (Portuguese) or an object with both languages: `{pt: 'Voo', en: 'Flight'}`. Interface strings live in `i18n.js`.

Always use relative paths: the site is served from a sub-path (`/tripufas/`).

## Running locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Credits

The map uses OpenStreetMap data (ODbL), CARTO basemaps, MapLibre GL JS, AWS Terrain Tiles and OSRM routing. Their licences require attribution on the map, so it stays as a collapsed (i) button in the map corner, which links to the full list under Settings > Credits and licences (`CREDITS` in `core.js`). Do not remove it.

## Privacy

The repository and the site are public. Never commit booking confirmation numbers, tax numbers, addresses, card details or documents.
