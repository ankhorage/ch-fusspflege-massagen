import Link from 'next/link';
import type { ReactNode } from 'react';

import { getRouteHref, type Locale, practice, type RouteKey } from '../constants/catalogue';
import type { PageHeroConfig } from '../constants/pageHero';
import type { getTranslationAsync } from '../getTranslationAsync';
import { createPracticeStructuredData } from '../../seo/createPracticeStructuredData';
import { getSearchConfiguration } from '../../seo/getSearchConfiguration';
import Controls from './Controls';
import PageHero, { type PageHeroSlide } from './PageHero';
import { PhoneLink } from './PhoneLink';
import PracticeNavigation, { type NavigationLabel } from './PracticeNavigation';
import { PracticePageContent } from './PracticePageContent';

type Translation = Awaited<ReturnType<typeof getTranslationAsync>>;

/*** Compose a localized page from the shared practice layout and centralized hero. */
export function PracticePage({
  heroConfig,
  locale,
  routeKey,
  t,
}: {
  heroConfig: PageHeroConfig[RouteKey];
  locale: Locale;
  routeKey: RouteKey;
  t: Translation;
}) {
  const booking = <AppointmentLink label={t('book')} />;
  const structuredData = createPracticeStructuredData(getSearchConfiguration().canonicalOrigin);
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />
      <a className="skip" href="#main">
        {t('skipToContent')}
      </a>
      <PracticeHeader booking={booking} locale={locale} routeKey={routeKey} t={t} />
      <PageHero
        description={heroConfig.descriptionKey ? t(heroConfig.descriptionKey) : undefined}
        playbackLabels={{ pause: t('pauseCarousel'), resume: t('resumeCarousel') }}
        slides={localizeHeroSlides(heroConfig, t)}
        title={t(heroConfig.titleKey)}
      >
        {routeKey === 'home' ? <HomeActions booking={booking} locale={locale} t={t} /> : undefined}
      </PageHero>
      <main id="main" data-route={routeKey}>
        <PracticePageContent booking={booking} locale={locale} routeKey={routeKey} t={t} />
      </main>
      <PracticeFooter locale={locale} t={t} />
    </>
  );
}

/*** Render the persistent practice header and localized navigation. */
function PracticeHeader({
  booking,
  locale,
  routeKey,
  t,
}: {
  booking: ReactNode;
  locale: Locale;
  routeKey: RouteKey;
  t: Translation;
}) {
  return (
    <header>
      <div className="header-inner">
        <PracticeBrand locale={locale} t={t} />
        <div className="header-preferences">
          <LocaleNavigation locale={locale} routeKey={routeKey} />
          <Controls
            labels={{
              appearanceDark: t('appearanceDark'),
              appearanceLight: t('appearanceLight'),
              appearanceSystem: t('appearanceSystem'),
              designCare: t('designCare'),
              designElegance: t('designElegance'),
              designNatural: t('designNatural'),
            }}
          />
        </div>
        {booking}
      </div>
      <LocalizedNavigation locale={locale} routeKey={routeKey} t={t} />
    </header>
  );
}

/*** Render the primary navigation with its complete localised label set. */
function LocalizedNavigation({
  locale,
  routeKey,
  t,
}: {
  locale: Locale;
  routeKey: RouteKey;
  t: Translation;
}) {
  return (
    <PracticeNavigation
      currentRoute={routeKey}
      labels={createNavigationLabels(t)}
      locale={locale}
      menuLabel={t('menu')}
      navigationLabel={t('mainNavigation')}
    />
  );
}

/*** Collect all navigation labels from the canonical translation resource. */
function createNavigationLabels(t: Translation) {
  return new Map<NavigationLabel, string>([
    ['treatments', t('treatments')],
    ['feet', t('feet')],
    ['hands', t('hands')],
    ['massage', t('massage')],
    ['prices', t('prices')],
    ['gifts', t('gifts')],
    ['about', t('about')],
    ['contact', t('contact')],
  ]);
}

/*** Render the practice identity linked to the localized home page. */
function PracticeBrand({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <Link className="brand" href={getRouteHref(locale, 'home')}>
      <span className="brand-icon">✳</span>
      <span>
        <strong>{practice.name}</strong>
        <small>
          {t('feet')} · {t('hands')} · {t('massage')}
        </small>
      </span>
    </Link>
  );
}

/*** Render the route-preserving language switch. */
function LocaleNavigation({ locale, routeKey }: { locale: Locale; routeKey: RouteKey }) {
  return (
    <div className="locale-navigation flex gap-3 text-sm">
      <Link aria-current={locale === 'de' ? 'page' : undefined} href={getRouteHref('de', routeKey)}>
        DE
      </Link>
      <Link aria-current={locale === 'en' ? 'page' : undefined} href={getRouteHref('en', routeKey)}>
        EN
      </Link>
    </div>
  );
}

/*** Render the reusable telephone appointment action. */
function AppointmentLink({ label }: { label: string }) {
  return <PhoneLink className="button primary" label={label} />;
}

/*** Render home-only calls to action inside the hero. */
function HomeActions({
  booking,
  locale,
  t,
}: {
  booking: ReactNode;
  locale: Locale;
  t: Translation;
}) {
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      {booking}
      <Link className="button secondary" href={getRouteHref(locale, 'feet')}>
        {t('explore')}
      </Link>
    </div>
  );
}

/*** Localize centralized hero image configuration for the ZORA Carousel boundary. */
function localizeHeroSlides(
  config: PageHeroConfig[RouteKey],
  t: Translation,
): readonly PageHeroSlide[] {
  return config.slides.map((slide) => ({
    key: slide.key,
    image: { src: slide.image.src, alt: t(slide.image.altKey), position: slide.image.position },
  }));
}

/*** Render the persistent localized practice footer. */
function PracticeFooter({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <footer>
      <div>
        <strong>{practice.name}</strong>
        <p>
          {practice.street} · {practice.town}
        </p>
        <PhoneLink />
      </div>
      <div className="flex flex-wrap gap-5">
        {(['home', 'contact', 'legal', 'privacy'] as const).map((key) => (
          <Link key={key} href={getRouteHref(locale, key)}>
            {t(key)}
          </Link>
        ))}
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Barbara Seitz</p>
        <p>
          {t('attribution')}{' '}
          <a href="https://ankhorage.com/" rel="noopener noreferrer" target="_blank">
            <strong>ankhorage.com</strong>
          </a>
        </p>
      </div>
    </footer>
  );
}
