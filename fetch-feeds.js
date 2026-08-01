const { writeFileSync } = require('node:fs');

// Verified working feed URLs (confirmed by a live fetch on 2026-08-01, 7/7 ok, 204 items).
// If a URL here ever starts failing, that failure will surface in the feeds[].error
// output rather than silently vanishing - see README's "Known risk" section.
const FEEDS = [
  { name: 'OilPrice.com', url: 'https://oilprice.com/rss/main' },
  { name: 'Rigzone', url: 'https://www.rigzone.com/news/rss/rigzone_latest.aspx' },
  { name: 'EIA Today in Energy', url: 'https://www.eia.gov/rss/todayinenergy.xml' },
  { name: 'Natural Gas Intel', url: 'https://www.naturalgasintel.com/feed/' },
  { name: 'FT Energy', url: 'https://www.ft.com/energy?format=rss' },
  { name: 'Offshore Energy', url: 'https://www.offshore-energy.biz/feed/' },
  { name: 'Google News (oil energy)', url: 'https://news.google.com/rss/search?q=oil+energy&hl=en-US&gl=US&ceid=US:en' },
];

const TIMEOUT_MS = 10000;

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, '&');
}

// WordPress feeds (e.g. Offshore Energy) truncate the excerpt mid-sentence with an
// ellipsis and append a "The post ... appeared first on X" boilerplate trailer -
// both waste the summary's 2-line clamp with non-content text.
function stripWordpressBoilerplate(text) {
  return text.replace(/\s*The post .*? appeared first on .*?\.?\s*$/i, '');
}

function trimTruncationMarkers(text) {
  return text.replace(/^[\s]*(\[…\]|\[\.\.\.\])[\s]*/, '').replace(/[\s]*(\[…\]|\[\.\.\.\])[\s]*$/, '');
}

function stripHtml(text) {
  if (!text) return '';
  let result = text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  // Some feeds (e.g. Google News) HTML-entity-encode markup inside the description,
  // so tags only become visible after decoding entities once. Decode, strip tags,
  // then decode again for any entities that were themselves inside the encoded markup.
  result = decodeEntities(result);
  result = result.replace(/<[^>]*>/g, ' ');
  result = decodeEntities(result);
  result = stripWordpressBoilerplate(result);
  result = result.replace(/\s+/g, ' ').trim();
  result = trimTruncationMarkers(result);
  return result.trim();
}

// Normalise for comparison only: lowercase, strip a trailing " - Source Name"
// suffix (Google News appends the outlet name this way), drop punctuation,
// collapse whitespace. Not used for display - only to detect redundancy.
function normalizeForComparison(text) {
  return text
    .toLowerCase()
    .replace(/\s+-\s+[^-]+$/, '')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Some feeds (Google News chief among them) put the headline back into the
// description verbatim or as a truncated prefix of it - a summary that adds
// nothing to a scan and burns the 2-line clamp for no benefit. Drop those,
// keeping only summaries that carry information beyond the title. General
// rule, not feed-specific: any source that does this gets the same treatment.
function dropIfRedundant(title, summary) {
  if (!summary) return summary;
  const t = normalizeForComparison(title);
  const s = normalizeForComparison(summary);
  if (!s) return '';
  if (s === t || t.startsWith(s) || s.startsWith(t)) return '';
  return summary;
}

function tagContent(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? match[1].trim() : '';
}

function attrContent(block, tag, attr) {
  const match = block.match(new RegExp(`<${tag}[^>]*${attr}=["']([^"']*)["'][^>]*\\/?>`, 'i'));
  return match ? match[1].trim() : '';
}

function parseDate(raw) {
  if (!raw) return null;
  const d = new Date(raw);
  return isNaN(d.getTime()) ? null : d;
}

function parseRss(xml, sourceName) {
  const items = [];
  const itemBlocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
  for (const block of itemBlocks) {
    const title = stripHtml(tagContent(block, 'title'));
    const link = stripHtml(tagContent(block, 'link'));
    const rawDesc = tagContent(block, 'description') || tagContent(block, 'content:encoded');
    const summary = dropIfRedundant(title, stripHtml(rawDesc));
    const dateRaw = tagContent(block, 'pubDate') || tagContent(block, 'dc:date');
    const date = parseDate(dateRaw);
    if (!title || !link) continue;
    items.push({
      title,
      link,
      source: sourceName,
      date: (date || new Date()).toISOString(),
      summary,
    });
  }
  return items;
}

function parseAtom(xml, sourceName) {
  const items = [];
  const entryBlocks = xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const block of entryBlocks) {
    const title = stripHtml(tagContent(block, 'title'));
    let link = attrContent(block, 'link', 'href');
    if (!link) link = stripHtml(tagContent(block, 'link'));
    const rawDesc = tagContent(block, 'summary') || tagContent(block, 'content');
    const summary = dropIfRedundant(title, stripHtml(rawDesc));
    const dateRaw = tagContent(block, 'updated') || tagContent(block, 'published');
    const date = parseDate(dateRaw);
    if (!title || !link) continue;
    items.push({
      title,
      link,
      source: sourceName,
      date: (date || new Date()).toISOString(),
      summary,
    });
  }
  return items;
}

function parseFeed(xml, sourceName) {
  if (/<feed[\s>]/i.test(xml) && /<entry[\s>]/i.test(xml)) {
    return parseAtom(xml, sourceName);
  }
  return parseRss(xml, sourceName);
}

function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, {
    signal: controller.signal,
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; OilDeskFetcher/1.0)' },
  }).finally(() => clearTimeout(timer));
}

async function fetchOneFeed(feed) {
  try {
    const res = await fetchWithTimeout(feed.url, TIMEOUT_MS);
    if (!res.ok) {
      return { name: feed.name, url: feed.url, ok: false, itemCount: 0, error: `HTTP ${res.status}`, items: [] };
    }
    const xml = await res.text();
    const items = parseFeed(xml, feed.name);
    return { name: feed.name, url: feed.url, ok: true, itemCount: items.length, error: null, items };
  } catch (err) {
    return { name: feed.name, url: feed.url, ok: false, itemCount: 0, error: err.message || String(err), items: [] };
  }
}

async function main() {
  const results = await Promise.all(FEEDS.map(fetchOneFeed));

  const feeds = results.map(({ name, url, ok, itemCount, error }) => ({ name, url, ok, itemCount, error }));
  const items = results
    .flatMap((r) => r.items)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const output = {
    fetchedAt: new Date().toISOString(),
    feeds,
    items,
  };

  const js = `window.FEED_DATA = ${JSON.stringify(output, null, 2)};\n`;
  writeFileSync('feeds.js', js, 'utf8');

  const okCount = feeds.filter((f) => f.ok).length;
  console.log(`Fetched ${okCount}/${feeds.length} feeds, ${items.length} items total.`);
  for (const f of feeds) {
    console.log(`  ${f.ok ? 'OK  ' : 'FAIL'} ${f.name} (${f.itemCount} items)${f.error ? ' - ' + f.error : ''}`);
  }
}

main();
