# Oil Desk Design System

Design system for **Oil Desk** — a single-user, local-first RSS reader for oil and energy news. Built to run from `file://` with no server, no build step, and no ongoing infrastructure. "Nothing spicy — the plainest thing that works."

Source: [crabby-connect/oil-rss](https://github.com/crabby-connect/oil-rss) (`README.md`, `DESIGN-PRINCIPLES.md`). Explore the repo directly for the fetch script and architecture notes — this design system covers the reader UI only.

## Product context

One product, one surface: the reader itself. There is no marketing site, no mobile app, no multi-user anything. The repo's README frames the whole project around a single constraint — all 7 source feeds block browser CORS — solved with a small Node fetch script that writes a static `feeds.js`, loaded by `index.html` via a plain `<script src>` tag. The design system here concerns only what that `index.html` reader looks like and reads like.

## Content fundamentals

- **Tone:** plain, technical, first-person-researcher. The design doc reads like engineering notes, not marketing copy — it explains *why*, flags judgement calls explicitly ("this is a judgement call, not a settled rule"), and cites verification ("verified in real Chrome... with contrast checked using a script").
- **No persona, no "you" copy.** This is a single-user tool for "the captain" / "him" — there's no onboarding voice, no marketing address to a user. UI copy is functional: headlines are the content itself, meta lines are source + timestamp, status lines are one factual sentence ("3 of 12 feeds failed — Reuters, Argus, Platts").
- **Casing:** sentence case throughout. The one exception is the day-heading label, which is uppercase + letter-spaced — deliberately the *only* place in the system that happens.
- **No emoji, ever.** Explicitly called out as an anti-pattern ("reads instantly as unfinished").
- **Error/empty copy is quiet and factual**, never apologetic or cute: "No unread items." not "Nothing here yet — check back soon! 👀".
- **Vibe:** restrained, engineering-minded, allergic to decoration for its own sake. The guiding test in the source doc: *"if a feature exists to demonstrate skill rather than to help him read the news at 7am, cut it."*

## Visual foundations

- **Colors:** two schemes (light/dark) via `prefers-color-scheme`, no manual toggle. Every value WCAG-contrast-checked against the page background (documented ratios, not eyeballed). Neither scheme uses pure black/white — off-black/off-white to avoid halation and glare. One accent only: a desaturated petroleum teal (`#0b5c53` light / `#5fd3c0` dark) used for links and focus states — deliberately *not* an oil-industry black-and-gold palette.
- **Type:** system font stack only (`system-ui, -apple-system, "Segoe UI", Roboto, Cantarell, "Helvetica Neue", Arial, sans-serif`) — no custom webfonts, by design, to stay dependency-free. Exactly 3 sizes (headline/body/meta) and 2 weights (400/600) — "genuinely enough." Sizes in `rem`; line-height set per tier, not globally. Measures capped in `ch` (headline 62ch, summary 68ch), with the container width driven from the same variable (a documented bug: independently-set `rem` container widths silently defeat `ch` measures).
- **Spacing:** uneven and grouped on purpose — tight within an item (4px headline→meta, 8px meta→summary), loose between items (12px, roughly 3× the intra-item gap). The ratio itself is what reads as hierarchy, without a divider.
- **Backgrounds:** flat solid colors only. No gradients, no glassmorphism, no imagery, no texture/pattern, no full-bleed anything — this is a text-reading tool.
- **Animation:** none, deliberately. At most a 100ms color transition on hover. `prefers-reduced-motion` honored globally. No entrance animation, no stagger, no hover-lift.
- **Hover / press states:** hover = underline appears on links (never underlined at rest — "hundreds of resting underlines is visual mud"); press has no distinct treatment (no scale/shrink effects anywhere in the system).
- **Borders / shadows / radius:** a single 1px hairline (`--border`) separates list items — no shadows anywhere, no border-radius on items or containers. Cards (bordered/rounded/shadowed boxes per item) are called out as *the* number-one hobbyist tell and explicitly rejected.
- **Layout:** one centered column, max-width = the summary measure. No sidebar, no grid, no masonry. Same layout serves desktop and the 390px mobile case — "single column *is* the mobile layout."
- **Transparency / blur:** none used anywhere.
- **Imagery:** none — no photography, no illustration. The product is a text list.
- **Focus states:** always a visible `:focus-visible` outline in the accent color — never suppressed.

## Iconography

**No icon system of any kind.** No icon font, no SVG icon set, no PNG icons, no emoji-as-icon, no Unicode glyphs standing in for icons. This is explicit in the source material, not an omission: per-source favicons are listed as a feature to skip, and emoji-as-UI is called out as an anti-pattern. Where a lesser reader app might reach for icons (unread dots, source badges, share icons), this system uses typography (weight + color) instead. If a future feature genuinely needs an icon (e.g. a refresh affordance), match the plain/flat aesthetic — no filled color icons, no bright brand-colored glyphs — but none exist in the source and none have been added here.

**No logo.** The source repo defines no brand mark. Wherever a mark would normally go, this system renders the plain wordmark "Oil Desk" in the UI font — no logotype was invented.

## Components

Enumerated from the component structure the source design doc itself defines (its "Starter CSS" + "Expected markup shape" sections) — this is a from-scratch personal tool with exactly four structural pieces, not a broad component library:

- **FeedItem** — headline (link) → source + timestamp → clamped 2-line summary (unread only). The core unit.
- **DayHeading** — sticky date-group label ("Today" / "Yesterday" / "Mon 28 Jul"). Grouping is always by date, never by source.
- **FeedStatusLine** — quiet one-line degradation notice when feeds fail ("3 of 12 feeds failed — Reuters, Argus, Platts"). Renders nothing when all feeds succeed.
- **EmptyState** — plain one-line text for an empty list. No illustration.

See `components/feed/`.

## Index

- `styles.css` — root stylesheet, imports everything below.
- `tokens/` — `colors.css` (light + dark scheme vars), `typography.css`, `spacing.css`, `base.css` (resets, focus ring, reduced-motion).
- `components/feed/` — FeedItem, DayHeading, FeedStatusLine, EmptyState (`.jsx` + `.d.ts` + `.prompt.md` each) and `feed.card.html`.
- `guidelines/` — foundation specimen cards: color schemes + contrast, type hierarchy/scale/stack, spacing rhythm/scale, restraint do/don't, no-cards, read/unread, focus ring.
- `ui_kits/oil-desk/` — `index.html`, a full interactive reader recreation (click a headline to mark it read; toggle the empty state).
- `thumbnail.html` — project tile.
- `SKILL.md` — Claude-Code-compatible skill wrapper for this design system.
- `github.md` — source repo association for one-click sync.

## Caveats

- The source repo (`crabby-connect/oil-rss`) contains only `README.md` and `DESIGN-PRINCIPLES.md` — no actual component code, no Figma, no logo/icon assets, no slide decks. Everything here is built directly from that written spec (which is unusually complete — full color ratios, exact CSS, markup shape), not reverse-engineered from screenshots or a live app.
- No fonts were substituted — the source explicitly specifies the OS system-font stack, so there was nothing to source or replace.
- The `FeedStatusLine` and `EmptyState` copy examples are illustrative (repo doesn't ship real feed-failure data); the UI kit uses realistic but invented headlines in the voice of the 7 named sources.

**Ask:** this system is a direct translation of one already-thorough design doc — there wasn't much to interpret. If you have a live build of Oil Desk (even a rough one), attach it and I'll cross-check these specimens against real rendered output, and pull in genuine feed content instead of placeholder headlines.
