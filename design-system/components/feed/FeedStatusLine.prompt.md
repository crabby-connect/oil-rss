# FeedStatusLine

Quiet, single-line degradation notice when some feeds fail. Never a modal, red banner, or toast — one broken feed must never blank the page.

```jsx
<FeedStatusLine failedCount={3} totalCount={12} failedSources={['Reuters','Argus','Platts']} />
```

Renders nothing when `failedCount` is 0. Faint tier text only — this is informational, not an error state that demands attention.
