import type { MetadataRoute } from 'next';

import { routes } from '../practice/constants/catalogue';
import type { getSearchConfiguration } from './getSearchConfiguration';

/*** Create indexable localized URLs only when launch indexing is explicitly enabled. */
export function createSitemapMetadata(
  configuration: ReturnType<typeof getSearchConfiguration>,
): MetadataRoute.Sitemap {
  if (!configuration.indexable || configuration.canonicalOrigin === undefined) return [];
  return routes.flatMap((route) =>
    (['de', 'en'] as const).map((locale) => {
      const slug = locale === 'de' ? route.slugs.de : route.slugs.en;
      return { url: `${configuration.canonicalOrigin}/${locale}${slug ? `/${slug}` : ''}` };
    }),
  );
}
