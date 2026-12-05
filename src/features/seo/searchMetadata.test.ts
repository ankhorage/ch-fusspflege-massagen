import { expect, test } from 'bun:test';

import { createRobotsMetadata } from './createRobotsMetadata';
import { createSitemapMetadata } from './createSitemapMetadata';
import { createSiteMetadata } from './createSiteMetadata';

test('keeps crawler access closed until the explicit launch configuration is enabled', () => {
  const configuration = { indexable: false };

  expect(createRobotsMetadata(configuration)).toEqual({
    rules: { userAgent: '*', disallow: '/' },
  });
  expect(createSitemapMetadata(configuration)).toEqual([]);
});

test('builds canonical and reciprocal language metadata from one localized route', () => {
  const metadata = createSiteMetadata({
    configuration: { canonicalOrigin: 'https://example.ch', indexable: true },
    locale: 'de',
    routeKey: 'feet',
    routePath: { de: '/de/fusspflege', en: '/en/foot-care' },
  });

  expect(metadata.title).toBe('Fusspflege');
  expect(metadata.alternates).toEqual({
    canonical: 'https://example.ch/de/fusspflege',
    languages: {
      'de-CH': 'https://example.ch/de/fusspflege',
      en: 'https://example.ch/en/foot-care',
      'x-default': 'https://example.ch/de/fusspflege',
    },
  });
  expect(metadata.robots).toEqual({ index: true, follow: true });
});

test('lists exactly the twenty localized canonical routes for an enabled customer domain', () => {
  const sitemap = createSitemapMetadata({
    canonicalOrigin: 'https://example.ch',
    indexable: true,
  });

  expect(sitemap).toHaveLength(20);
  expect(sitemap).toContainEqual({ url: 'https://example.ch/de' });
  expect(sitemap).toContainEqual({ url: 'https://example.ch/en/foot-care' });
  expect(createRobotsMetadata({ canonicalOrigin: 'https://example.ch', indexable: true })).toEqual({
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://example.ch/sitemap.xml',
  });
});
