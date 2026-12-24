# BroPlanBana

Plan a trip across India.

BroPlanBana is a free trip planner covering **50 origin cities**, **100 destinations** and **42 traveller tools**. Pick where you are starting from and where you want to go, and it builds a practical plan: routes and fare estimates, day-by-day ideas, stays, food, local transport, shopping, phrases, packing and safety notes.

**Live site:** https://broplanbana.online/

## Features

- Route plans for 50 origins x 100 destinations
- Train, flight, bus and road options with booking deep links
- Fare ranges clearly labelled as estimates, never shown as live fares
- Day plans, places to stay, food, local transport and shopping
- Scam Price Checker with source and date shown for prices
- 42 traveller tools: budget calculator, packing checklist, fuel and toll,
  expense splitter, weather, best time to visit, and more
- Works as an installable PWA, mobile-first

## Run it locally

No build step and no dependencies. Serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/

Opening `index.html` directly from disk will not load the data chunks,
so use a local server.

## Project structure

| Path | What it is |
| --- | --- |
| `index.html` | The whole app shell: UI, wizard and plan rendering |
| `tools.js` | The 42 traveller tools |
| `data-core.js` | Shared core data loaded on every visit |
| `data/` | One data chunk per destination (100 files), loaded on demand |
| `split_data.js` | Regenerates the `data/` chunks from a full `data.js` (not in this repo; chunks are the source here) |
| Photos | Not included in this repo; production serves them as `/img/<id>.webp` from Cloudflare KV |
| `privacy.html`, `terms.html` | Privacy policy and terms |
| `sw.js`, `manifest.json` | PWA service worker and manifest |

In production the site runs on Cloudflare Workers with the HTML, data
chunks and photos served from KV. Any static host works for a fork.

## Before you deploy your own copy

- Replace the placeholder UPI id `your-upi-id@yourbank` and `YOUR NAME`
  in `index.html` with your own details, or remove the support section.
- Replace the support email, canonical URLs and Open Graph URLs with
  your own domain.
- Fare and price data is a guide collected from public sources and
  changes over time. Always confirm on the official booking site.

## Contributing

Corrections to fares, timings and local information are welcome.
Please include a reliable source and the date you checked it.
See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code is released under the [MIT License](LICENSE).
Destination photos and other third-party material remain the property
of their respective owners and are not covered by the MIT license.

Made by [Nitesh Chauhan](https://broplanbana.online/).
