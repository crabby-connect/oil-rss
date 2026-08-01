export interface FeedStatusLineProps {
  /** Number of feeds that failed to load this run */
  failedCount: number;
  /** Total feeds attempted */
  totalCount: number;
  /** Names of the failed sources, e.g. ["Reuters", "Argus"] */
  failedSources: string[];
}
