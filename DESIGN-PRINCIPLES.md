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

Font stack: `system-ui, -apple-system, sans-serif` — no custom web fonts. Keeps the reader dependency-free and matches the "plainest thing that works" brief from the README; the OS's native UI font is legible by default and needs no loading step.
