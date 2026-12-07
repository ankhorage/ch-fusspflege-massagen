import type { MetadataRoute } from 'next';

import { createSitemapMetadata } from '../features/seo/createSitemapMetadata';
import { getSearchConfiguration } from '../features/seo/getSearchConfiguration';

/*** Serve the localized sitemap only after an explicit production launch. */
export default function sitemap(): MetadataRoute.Sitemap {
  return createSitemapMetadata(getSearchConfiguration());
}
