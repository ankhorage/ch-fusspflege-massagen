import type { MetadataRoute } from 'next';

import { createRobotsMetadata } from '../features/seo/createRobotsMetadata';
import { getSearchConfiguration } from '../features/seo/getSearchConfiguration';

/*** Serve crawler directives from the current fail-closed deployment configuration. */
export default function robots(): MetadataRoute.Robots {
  return createRobotsMetadata(getSearchConfiguration());
}
