# FeedItem

A single feed article row: headline (link) → source + timestamp → clamped summary. The core unit of the reader.

```jsx
<FeedItem
  href="https://example.com/a"
  headline="OPEC+ signals output hold through Q3"
  source="Rigzone"
  timestamp="2h ago"
  summary="Ministers cited demand uncertainty as the primary driver of the extension."
  read={false}
/>
```

Variants:
- `read=true` — headline drops to muted/400-weight, summary is hidden entirely (not just truncated further).
- No `summary` — renders headline + meta only; layout doesn't shift.
- Never wrap the source in a coloured badge/pill — plain muted text only.
