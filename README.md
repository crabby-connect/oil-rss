# Oil Desk

A simple RSS reader for oil and energy news, built to run in the captain's browser. Single user, local use, low maintenance. Nothing spicy — this is the plainest thing that works.

## Purpose

Pull headlines from a handful of trusted oil/energy sources into one page, with no server, no build step, and no ongoing infrastructure to babysit.

## Feeds

7 verified working:

- OilPrice.com
- Rigzone
- EIA Today in Energy
- Natural Gas Intel
- FT Energy
- Offshore Energy
- Google News keyword search (also serves as the workaround for Reuters, below)

Dead, HTML-serving, or bot-blocked — do not attempt: Reuters (killed its public RSS), Hart Energy, World Oil, OPEC, Argus, Platts, IEA, Energy Voice.

## The central constraint

This is the whole reason for the architecture below, so it's worth explaining properly.

1. **All 7 feeds block browser JavaScript via CORS.** This was confirmed in real Chrome, not inferred from response headers. Two feeds looked permissive under header inspection alone but still block in practice — offshore-energy.biz echoes its own domain in `Access-Control-Allow-Origin` rather than the requester's, which reads as a green light on paper but fails in a real fetch. A header-only survey gives false positives; don't trust one.

2. **Public CORS proxies don't hold up.** AllOrigins worked fine on a single request, then collapsed under the load of 7 sequential feeds — 520/522/502 errors across the board, each request taking 10–35s before failing. Not a viable dependency.

3. **The obvious fallback — snapshot feeds to a local `feeds.json` and `fetch()` it from the page — silently fails.** Opened from `file://`, Chrome blocks `fetch()` of even a sibling local file. There's no console error that points at CORS in the way you'd expect; it just doesn't load. This is the subtlest failure mode of the three — call it out plainly so nobody rediscovers it the hard way.

## The architecture

- One small Node script (~45 lines) fetches the 7 feeds and writes `feeds.js` containing `window.FEED_DATA = {...}`.
- A static `index.html` loads it with a plain `<script src="feeds.js">` tag. Script tags are not subject to CORS, which is why this works straight from `file://` with no server involved.
- Zero dependencies, no build step, no server, no proxy.

Verified end-to-end: all 7 feeds fetched in ~4s, 115 items parsed, 0 malformed, rendering from `file://` in real Chrome with no console errors.

## Known risk

Dead feeds fail silently. If a source goes away or starts blocking, it just quietly stops appearing in the fetch output — nothing surfaces the gap. Worth addressing when the reader itself is built (e.g. logging per-feed item counts on each run).

## How to use

1. Run the fetch script to pull the latest headlines:
   ```
   node fetch-feeds.js
   ```
2. Open `index.html` directly in a browser (double-click, or `file://` path — no server needed).

Re-run step 1 whenever you want fresh headlines; `index.html` just reads whatever `feeds.js` currently contains.

## File layout

```
oil-rss/
├── fetch-feeds.js   # fetches the 7 feeds, writes feeds.js
├── feeds.js         # generated — window.FEED_DATA = {...}
└── index.html        # static page, loads feeds.js via <script src>
```
