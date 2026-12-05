import { expect, test } from 'bun:test';

import { createRobotsMetadata } from './createRobotsMetadata';
import { createSitemapMetadata } from './createSitemapMetadata';

test('keeps crawler access closed until the explicit launch configuration is enabled', () => {
  const configuration = { indexable: false };

  expect(createRobotsMetadata(configuration)).toEqual({
    rules: { userAgent: '*', disallow: '/' },
  });
  expect(createSitemapMetadata(configuration)).toEqual([]);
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
