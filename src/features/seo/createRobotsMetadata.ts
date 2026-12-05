import type { MetadataRoute } from 'next';

import type { getSearchConfiguration } from './getSearchConfiguration';

/*** Create deployment-safe crawler directives. */
export function createRobotsMetadata(
  configuration: ReturnType<typeof getSearchConfiguration>,
): MetadataRoute.Robots {
  return configuration.indexable
    ? {
        rules: { userAgent: '*', allow: '/' },
        sitemap: `${configuration.canonicalOrigin}/sitemap.xml`,
      }
    : { rules: { userAgent: '*', disallow: '/' } };
}
