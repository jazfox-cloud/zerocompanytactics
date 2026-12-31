import { siteConfig } from '../config/site.config.ts';
import type { RouteConfig } from '../config/schema.ts';

// Actual substantive page edits (America/Los_Angeles), not source-check or build dates.
// Publication timestamps are unverified; deliberately omit datePublished.
export const articleModified: Readonly<Record<string, string>> = {
  '/guides/difficulty-permadeath/': '2026-12-28', // d2f7edf
  '/guides/squad-size-operators/': '2026-12-08', // 980bd45
};

export function articleSchema(route: RouteConfig): Record<string, unknown>[] {
  const dateModified = articleModified[route.path];
  if (!dateModified) return [];
  return [{
    '@context': 'https://schema.org', '@type': 'Article',
    headline: route.title, description: route.description,
    mainEntityOfPage: new URL(route.path, siteConfig.origin).href,
    dateModified,
  }];
}
