# Design Principles — Oil Desk

Design research for the reader UI, verified in real Chrome (light, dark, and 390px viewport), with contrast checked against WCAG using a script. This documents the reasoning, not just the outcome — several of these are judgement calls, flagged as such below.

## Item hierarchy

Three tiers per item, in order of visual weight:

1. **Headline** — 600 weight, full colour, largest size.
2. **Source** — muted, medium weight.
3. **Timestamp** — faintest.

Source deliberately outranks timestamp. This is the researcher's reasoning, not a documented convention: in a reverse-chronological feed, position on the page already encodes recency, so the timestamp is largely redundant information. Source, on the other hand, changes a click decision — knowing it's Rigzone vs. a Google News aggregation result affects whether you bother. Rank by what changes the reader's decision, not by what's most prominent elsewhere.

No coloured pills or badges for source names. Repeated hundreds of times down a feed, they turn the list into confetti. Plain muted text carries the same information without the visual noise.

## Summary line

2 lines max, clamped, shown only on unread items.

Hiding the summary once an item is read collapses noise as you scan back through a list — you don't need the same two lines of context every time you pass something you've already seen.

This is a judgement call, not a settled rule: NetNewsWire shows no excerpt at all, ever, and that's an equally defensible position. The choice here trades a bit of extra text for read items in exchange for scan speed on unread ones.

## Spacing

Spacing is uneven and grouped, not uniform — it should read as a hierarchy on its own before you even parse text weight.

- Headline → meta: 4px (tight)
- Meta → summary: 8px
- Between items: 12px (loose)

The gap between items should land at roughly 3x the gap inside one item. That ratio is what makes an item read as one visual unit and the boundary between items unambiguous, without needing a rule or divider.

## Grouping

Grouped by date, with sticky headings (Today / Yesterday / Mon 28 Jul). All feeds are merged into one reverse-chronological stream under these headings.

Never group by source. If source-based grouping is wanted, it should be a filter the reader applies on top of the merged stream — not a change to the underlying grouping, which stays date-based and merged.

## Typography

Font stack: `system-ui, -apple-system, "Segoe UI", Roboto, Cantarell, "Helvetica Neue", Arial, sans-serif` — no custom web fonts. Keeps the reader dependency-free and matches the "plainest thing that works" brief from the README; the OS's native UI font is legible by default and needs no loading step.

Sizes, weights, and line-heights per tier:

| Tier | Size | Weight | Line-height |
|---|---|---|---|
| Headline | 1.0625rem | 600 | 1.35 |
| Summary | 0.9375rem | 400 | 1.55 |
| Meta (source/timestamp) | 0.8125rem | 400–500 | — |

Sizes are in `rem`, not `px`, so browser zoom and the user's font-size settings are respected. Line-height is set per tier rather than once globally — a single global line-height is the most common amateur typography mistake, since a headline and a summary don't want the same one.

Measures (line length): headline max 62ch, summary max 68ch — both inside the 45–75ch range typographic research converges on for comfortable reading.

**Bug found in the browser:** setting a container `max-width` in `rem` *and* measures in `ch` on the same layout means the container silently wins and the `ch` values become dead code — the text never actually reaches its `ch` limit. Drive the container width from the measure variable itself, don't set both independently.

## Colour

Every value below was run through a WCAG contrast script, not eyeballed. Ratios are against the page background.

**Light:** bg `#fbfbf9` · surface `#ffffff` · text `#1a1a18` (16.8:1) · muted `#5f5f5a` (6.2:1) · faint `#70706a` (4.8:1) · accent `#0b5c53` (7.6:1) · visited `#6b5f7a` (5.7:1) · border `#e4e4de`

**Dark:** bg `#16171a` · surface `#1e1f23` · text `#e8e8e4` (14.6:1) · muted `#a0a099` (6.8:1) · faint `#8f8f88` (5.5:1) · accent `#5fd3c0` (9.9:1) · visited `#b9a8cc` (8.1:1) · border `#2c2e33`

All text tiers clear WCAG AA (4.5:1) in both schemes, timestamps included. The first pass had `faint` at 3.35:1 — that's the large-text/UI-component tier, not good enough for 13px meta text. Muted text that's actually illegible is the single most common failure in hobby dark modes.

Neither scheme uses pure black or white. Off-black `#16171a` avoids the halation effect pure `#000` causes for readers with astigmatism (roughly 1 in 3 people). Off-white `#fbfbf9` cuts glare on long sessions.

The accent is a desaturated petroleum teal — one accent colour, used for links and focus states. Deliberately not oil-black-and-gold (see Restraint, below).

## Dark mode mechanism

1. Declare `color-scheme: light dark` on `:root`. The step people skip — without it you get a dark page with a glaring white scrollbar, because form controls and browser chrome don't follow the page's own theme.
2. Define the palette as custom properties on `:root`, with light values as the default.
3. Override *only* the custom property values inside `@media (prefers-color-scheme: dark)`. Never re-declare component rules per theme — that doubles the CSS and lets the two themes drift apart over time.

Skip `light-dark()` — not widely supported until around November 2026. Skip a manual toggle entirely — respecting the OS setting is the whole job for a personal, single-user tool.

## Restraint — what not to build

Specific things that make hobby projects look amateurish, with the fix for each:

- **Cards.** Every item in a bordered, rounded, drop-shadowed box. The number one tell. Adds ~40px of chrome per item, roughly halves how many headlines fit on a screen, and creates a shadow-and-border rhythm that competes with the text. **Instead:** whitespace plus a 1px hairline. No card, no shadow, no radius on list items.
- **Gradients and glassmorphism.** Backdrop-blur headers, purple-to-blue gradients. Dated, and they fight the text. **Instead:** flat solid backgrounds.
- **Theming it like the subject.** Black-and-gold oil palette, barrel or derrick icons, drilling metaphors. Literal industry theming reads as a template. The content is about oil; the interface should be about reading. **Instead:** neutral greys, one restrained accent.
- **Animation.** Fade-in-on-scroll, staggered list entrances, hover lift transforms. On a list refreshed many times a day this becomes actively irritating within a week. **Instead:** no entrance animation at all. At most a 100ms colour transition on hover. Honour `prefers-reduced-motion`.
- **Emoji as UI.** Reads instantly as unfinished.
- **Multiple accent colours.** A different colour per source. **Instead:** one accent, full stop.
- **Too many weights and sizes.** **Instead:** 3 sizes, 2 weights (400/600). Genuinely enough.
- **Letter-spaced all-caps body text.** Fine for a tiny date heading, painful anywhere else.
- **Density theatre.** Sparklines, unread-count badges everywhere, reading-time estimates, relative time down to the second.

Features not to build: infinite scroll (breaks the have-I-seen-this instinct — paginate or cap the list instead), a settings panel, multi-column masonry, a built-in article reader, tag clouds, search-as-you-type over a few hundred items, service worker/offline support, virtualised scrolling. None earn their complexity at this scale.

General test: if a feature exists to demonstrate skill rather than to help him read the news at 7am, cut it.

## What is worth the effort — ranked

Ranked by daily-use value per unit of effort.

1. **Read/unread distinction.** Highest value by a wide margin. Without it a feed reader is unusable within days — you re-scan the same headlines every visit. It's the difference between a reader and a static list. Implementation: a `localStorage` set of seen item IDs (link URL or guid). Read = normal weight, muted colour, summary hidden. Unread = 600 weight, full colour, summary shown. Avoid a coloured dot as the *only* signal — colour as the sole channel fails for colourblind users. Weight plus colour together is robust.

2. **Link affordance and hit target.** The entire headline must be the link, opening in a new tab (`target="_blank" rel="noopener"`). A headline that isn't clickable along its full length is a daily papercut. Style `:visited` — one of the few places the browser gives you persistent state for free. Underline on hover, not at rest; hundreds of resting underlines is visual mud.

3. **Per-feed loading and error states.** This is where feed readers actually live: individual feeds fail constantly. One broken feed must never blank the page. Show whatever succeeded, and put a quiet single line at the top: "3 of 12 feeds failed — Reuters, Argus, Platts." No modal, no red banner, no toast. Skip skeleton screens; a plain "Loading…" is honest at this scale.

4. **Responsive on a phone.** Almost free if the layout is one centred column from the start — single column *is* the mobile layout. Needs: viewport meta tag, 16px minimum tappable text, generous vertical padding, no horizontal overflow. Verified at 390px: no overflow, no media query needed. Do not build a separate mobile layout.

5. **Keyboard navigation.** Genuinely useful but desktop-only and serves power users, so it ranks below the above. Follow the Google Reader convention that Feedly, Inoreader, FreshRSS, and Tiny Tiny RSS all inherited: `j` next, `k` previous, `o` or Enter open, `r` refresh. Do not invent your own keys. Worth it only once 1–4 are solid. Non-negotiable regardless: a visible `:focus-visible` outline. Never `outline: none`.

6. **Empty states.** Real but low-frequency. One line of plain text. No illustration, no clever copy.

**Decoration — skip:** per-source favicons, dark/light toggle, reading-time estimates, per-item share buttons, mark-all-read animations, unread count in `document.title`, sort/filter controls, infinite scroll.

## Rules for the developer

- **R1.** One centred column. Max width = the summary measure. No sidebar, no grid.
- **R2.** Three tiers per item: headline (bold, dark) > source (muted, medium) > timestamp (faint). Never equal weight.
- **R3.** No cards. Whitespace groups; a 1px hairline separates. No shadows, no radius on items.
- **R4.** Space unevenly — tight within an item, roughly 3x looser between items.
- **R5.** Summary clamped to 2 lines, unread items only. Never more.
- **R6.** 3 type sizes, 2 weights (400/600). Sizes in rem.
- **R7.** One accent colour. Everything else neutral grey.
- **R8.** `color-scheme: light dark` plus custom properties; dark mode overrides variables only, never component rules.
- **R9.** All text at least 4.5:1 in both schemes, timestamps included. No pure black or white.
- **R10.** Whole headline is the link; new tab; underline on hover; style `:visited`.
- **R11.** Group by date with sticky headings. Merged reverse-chronological. Never group by source.
- **R12.** A failed feed degrades to one quiet line of text and never blanks the page.
- **R13.** Visible focus ring always. Honour `prefers-reduced-motion`.
- **R14.** No animation, no gradients, no emoji, no industry theming.

## Starter CSS

Verified in Chrome across light, dark, and 390px phone width, with all contrast ratios meeting AA. This is the whole design system, roughly 135 lines — it should not grow much.

```css
:root {
  color-scheme: light dark;

  --font-ui: system-ui, -apple-system, "Segoe UI", Roboto, Cantarell,
             "Helvetica Neue", Arial, sans-serif;

  --size-headline: 1.0625rem;
  --size-body:     0.9375rem;
  --size-meta:     0.8125rem;

  --lh-headline: 1.35;
  --lh-body:     1.55;

  --measure-headline: 62ch;
  --measure-summary:  68ch;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;

  --bg:      #fbfbf9;
  --surface: #ffffff;
  --text:    #1a1a18;
  --muted:   #5f5f5a;
  --faint:   #70706a;
  --accent:  #0b5c53;
  --visited: #6b5f7a;
  --border:  #e4e4de;
  --focus:   #0b5c53;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg:      #16171a;
    --surface: #1e1f23;
    --text:    #e8e8e4;
    --muted:   #a0a099;
    --faint:   #8f8f88;
    --accent:  #5fd3c0;
    --visited: #b9a8cc;
    --border:  #2c2e33;
    --focus:   #5fd3c0;
  }
}

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-ui);
  font-size: var(--size-body);
  line-height: var(--lh-body);
  -webkit-text-size-adjust: 100%;
}

.feed {
  max-width: var(--measure-summary);
  margin: 0 auto;
  padding: var(--space-4);
}

.item {
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--border);
}

.item__headline {
  margin: 0;
  font-size: var(--size-headline);
  font-weight: 600;
  line-height: var(--lh-headline);
  max-width: var(--measure-headline);
  text-wrap: balance;
}

.item__headline a { color: inherit; text-decoration: none; }
.item__headline a:hover { text-decoration: underline; }
.item__headline a:visited { color: var(--visited); }

.item.is-read .item__headline a { color: var(--muted); font-weight: 400; }
.item.is-read .item__summary { display: none; }

.item__meta {
  margin-top: var(--space-1);
  font-size: var(--size-meta);
  color: var(--faint);
  display: flex;
  gap: var(--space-2);
  align-items: baseline;
  flex-wrap: wrap;
}

.item__source { color: var(--muted); font-weight: 500; }

.item__summary {
  margin: var(--space-2) 0 0;
  color: var(--muted);
  max-width: var(--measure-summary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.day-heading {
  position: sticky;
  top: 0;
  background: var(--bg);
  margin: var(--space-5) 0 var(--space-2);
  padding: var(--space-2) 0;
  font-size: var(--size-meta);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--faint);
}

:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
  border-radius: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Expected markup shape:

```html
<main class="feed">
  <h2 class="day-heading">Today</h2>
  <article class="item">
    <h3 class="item__headline"><a href="..." target="_blank" rel="noopener">Headline</a></h3>
    <p class="item__meta"><span class="item__source">Reuters</span><span>2h ago</span></p>
    <p class="item__summary">Two lines max.</p>
  </article>
</main>
```

`is-read` goes on the `article` element when the item has been seen.

Whether summaries are usable at all depends on what the feeds actually emit — many wire feeds ship description fields that are empty, truncated, or full of HTML and tracking markup. If summaries prove unreliable in practice, drop them and go headline + source + time; the layout degrades cleanly with no CSS changes. Whichever way that shakes out, any summary text must be inserted as `textContent`, never `innerHTML` — feed items are untrusted external content, and `innerHTML` would let a malicious or compromised feed run arbitrary script in the page.
