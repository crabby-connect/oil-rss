export interface FeedItemProps {
  /** Article URL, opened in a new tab */
  href: string;
  /** Headline text — the entire headline is the clickable link */
  headline: string;
  /** Source name (e.g. "Rigzone") — muted, medium weight, never a coloured pill */
  source: string;
  /** Relative timestamp text (e.g. "2h ago") — faintest tier */
  timestamp: string;
  /** 1-2 sentence summary; only rendered when unread, clamped to 2 lines */
  summary?: string;
  /** Read items drop to muted/normal weight and hide the summary */
  read?: boolean;
  onClick?: () => void;
}
