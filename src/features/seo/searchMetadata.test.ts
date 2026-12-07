import { expect, test } from 'bun:test';

import { getRouteHref, routes } from '../practice/constants/catalogue';
import { createPracticeStructuredData } from './createPracticeStructuredData';
import { createRobotsMetadata } from './createRobotsMetadata';
import { createSitemapMetadata } from './createSitemapMetadata';
import { createSiteMetadata } from './createSiteMetadata';
import { getSearchConfiguration } from './getSearchConfiguration';

test.each([
  [{}, false],
  [
    {
      SEO_INDEXING_ENABLED: 'false',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://example.ch',
    },
    false,
  ],
  [
    {
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'preview',
      NEXT_PUBLIC_SITE_URL: 'https://example.ch',
    },
    false,
  ],
  [
    {
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'http://example.ch',
    },
    false,
  ],
  [
    {
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://example.ch/path',
    },
    false,
  ],
  [
    {
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://practice.vercel.app',
    },
    false,
  ],
  [
    {
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://ch-fusspflege-massagen-git-feature-ankhorage.vercel.app',
    },
    false,
  ],
  [
    {
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://example.ch',
    },
    true,
  ],
])('makes the indexing decision fail closed for %o', (environment, indexable) => {
  expect(getSearchConfiguration(environment).indexable).toBe(indexable);
});

test('normalizes the explicitly enabled verified customer origin', () => {
  expect(
    getSearchConfiguration({
      SEO_INDEXING_ENABLED: 'true',
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://example.ch',
    }),
  ).toEqual({ canonicalOrigin: 'https://example.ch', indexable: true });
});

test('keeps crawler access closed until the explicit launch configuration is enabled', () => {
  const configuration = { indexable: false };

  expect(createRobotsMetadata(configuration)).toEqual({
    rules: { userAgent: '*', disallow: '/' },
  });
  expect(createSitemapMetadata(configuration)).toEqual([]);
});

test('uses only factual local-business structured data without ratings or medical classification', () => {
  const data = createPracticeStructuredData('https://example.ch');
  expect(data).toMatchObject({
    '@type': 'LocalBusiness',
    url: 'https://example.ch',
    telephone: '079 310 30 11',
  });
  expect(data).not.toHaveProperty('aggregateRating');
  expect(data).not.toHaveProperty('openingHours');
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

test('keeps every localized route uniquely described and reciprocally canonical', () => {
  const configuration = { canonicalOrigin: 'https://example.ch', indexable: true };
  const metadata = routes.flatMap((route) =>
    (['de', 'en'] as const).map((locale) =>
      createSiteMetadata({
        configuration,
        locale,
        routeKey: route.key,
        routePath: {
          de: getRouteHref('de', route.key),
          en: getRouteHref('en', route.key),
        },
      }),
    ),
  );

  const titles = metadata.map((entry) => entry.title);
  const descriptions = metadata.map((entry) => entry.description);

  expect(metadata).toHaveLength(20);
  expect(new Set(titles).size).toBe(20);
  expect(new Set(descriptions).size).toBe(20);
  expect(
    metadata.every((entry) =>
      Boolean(entry.alternates?.canonical && entry.alternates.languages?.['de-CH']),
    ),
  ).toBe(true);
});
