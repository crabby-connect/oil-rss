/* @ds-bundle: {"format":4,"namespace":"OilDeskDesignSystem_57352c","components":[{"name":"DayHeading","sourcePath":"components/feed/DayHeading.jsx"},{"name":"EmptyState","sourcePath":"components/feed/EmptyState.jsx"},{"name":"FeedItem","sourcePath":"components/feed/FeedItem.jsx"},{"name":"FeedStatusLine","sourcePath":"components/feed/FeedStatusLine.jsx"}],"sourceHashes":{"components/feed/DayHeading.jsx":"079766c84eeb","components/feed/EmptyState.jsx":"a002dd5ba544","components/feed/FeedItem.jsx":"4cb3ef409c2c","components/feed/FeedStatusLine.jsx":"9d3e66bf1d3d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.OilDeskDesignSystem_57352c = window.OilDeskDesignSystem_57352c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/feed/DayHeading.jsx
try { (() => {
function DayHeading({
  children
}) {
  return React.createElement('h2', {
    style: {
      position: 'sticky',
      top: 0,
      background: 'var(--bg)',
      margin: 'var(--space-5) 0 var(--space-2)',
      padding: 'var(--space-2) 0',
      fontSize: 'var(--size-meta)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--faint)'
    }
  }, children);
}
Object.assign(__ds_scope, { DayHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/DayHeading.jsx", error: String((e && e.message) || e) }); }

// components/feed/EmptyState.jsx
try { (() => {
function EmptyState({
  children
}) {
  return React.createElement('p', {
    style: {
      color: 'var(--muted)',
      padding: 'var(--space-4) 0'
    }
  }, children);
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feed/FeedItem.jsx
try { (() => {
function FeedItem({
  href,
  headline,
  source,
  timestamp,
  summary,
  read,
  onClick
}) {
  return React.createElement('article', {
    className: 'item' + (read ? ' item--read' : ''),
    style: {
      padding: 'var(--space-3) 0',
      borderBottom: '1px solid var(--border)'
    }
  }, React.createElement('h3', {
    style: {
      margin: 0,
      fontSize: 'var(--size-headline)',
      fontWeight: 600,
      lineHeight: 'var(--lh-headline)',
      maxWidth: 'var(--measure-headline)',
      textWrap: 'balance'
    }
  }, React.createElement('a', {
    href,
    target: '_blank',
    rel: 'noopener',
    onClick,
    style: {
      color: read ? 'var(--muted)' : 'inherit',
      fontWeight: read ? 400 : 600,
      textDecoration: 'none'
    }
  }, headline)), React.createElement('p', {
    style: {
      margin: 'var(--space-1) 0 0',
      fontSize: 'var(--size-meta)',
      color: 'var(--faint)',
      display: 'flex',
      gap: 'var(--space-2)',
      alignItems: 'baseline',
      flexWrap: 'wrap'
    }
  }, React.createElement('span', {
    style: {
      color: 'var(--muted)',
      fontWeight: 500
    }
  }, source), React.createElement('span', null, timestamp)), !read && summary ? React.createElement('p', {
    style: {
      margin: 'var(--space-2) 0 0',
      color: 'var(--muted)',
      maxWidth: 'var(--measure-summary)',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, summary) : null);
}
Object.assign(__ds_scope, { FeedItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/FeedItem.jsx", error: String((e && e.message) || e) }); }

// components/feed/FeedStatusLine.jsx
try { (() => {
function FeedStatusLine({
  failedCount,
  totalCount,
  failedSources
}) {
  if (!failedCount) return null;
  return React.createElement('p', {
    style: {
      margin: '0 0 var(--space-3)',
      fontSize: 'var(--size-meta)',
      color: 'var(--faint)'
    }
  }, failedCount + ' of ' + totalCount + ' feeds failed — ' + failedSources.join(', '));
}
Object.assign(__ds_scope, { FeedStatusLine });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/FeedStatusLine.jsx", error: String((e && e.message) || e) }); }

__ds_ns.DayHeading = __ds_scope.DayHeading;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.FeedItem = __ds_scope.FeedItem;

__ds_ns.FeedStatusLine = __ds_scope.FeedStatusLine;

})();
