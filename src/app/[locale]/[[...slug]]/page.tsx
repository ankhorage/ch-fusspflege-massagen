import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PracticePage } from '../../../features/practice/components/PracticePage';
import { getRouteHref, type Locale, routes } from '../../../features/practice/constants/catalogue';
import { getPageHeroConfig } from '../../../features/practice/constants/pageHero';
import { getTranslationAsync } from '../../../features/practice/getTranslationAsync';
import { createSiteMetadata } from '../../../features/seo/createSiteMetadata';
import { getSearchConfiguration } from '../../../features/seo/getSearchConfiguration';

interface Params {
  locale: string;
  slug?: string[];
}

/*** Pre-render all localized pages. */
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale: Locale = params.locale === 'en' ? 'en' : 'de';
  return routes.map((route) => {
    const slug = locale === 'de' ? route.slugs.de : route.slugs.en;
    return { slug: slug ? [slug] : [] };
  });
}

/*** Generate unique localized metadata for each statically rendered practice route. */
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== 'de' && locale !== 'en') notFound();
  const route = routes.find(
    (candidate) =>
      (locale === 'de' ? candidate.slugs.de : candidate.slugs.en) === (slug ?? []).join('/'),
  );
  if (!route) notFound();
  return createSiteMetadata({
    configuration: getSearchConfiguration(),
    locale,
    routeKey: route.key,
    routePath: { de: getRouteHref('de', route.key), en: getRouteHref('en', route.key) },
  });
}

/*** Resolve a localized route and render its shared practice page. */
export default async function Page({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (locale !== 'de' && locale !== 'en') notFound();
  const route = routes.find(
    (candidate) =>
      (locale === 'de' ? candidate.slugs.de : candidate.slugs.en) === (slug ?? []).join('/'),
  );
  if (!route) notFound();
  const heroConfig = getPageHeroConfig(route.key);
  if (!heroConfig) notFound();
  const t = await getTranslationAsync(locale);
  return <PracticePage heroConfig={heroConfig} locale={locale} routeKey={route.key} t={t} />;
}
