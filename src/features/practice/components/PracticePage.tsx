import Link from 'next/link';
import type { ReactNode } from 'react';

import { getRouteHref, type Locale, practice, type RouteKey } from '../constants/catalogue';
import type { PageHeroConfig } from '../constants/pageHero';
import type { getTranslationAsync } from '../getTranslationAsync';
import Controls from './Controls';
import PageHero, { type PageHeroSlide } from './PageHero';
import PracticeNavigation from './PracticeNavigation';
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
  return (
    <>
      <a className="skip" href="#main">
        {locale === 'de' ? 'Zum Inhalt' : 'Skip to content'}
      </a>
      <PracticeHeader booking={booking} locale={locale} routeKey={routeKey} t={t} />
      <PageHero slides={localizeHeroSlides(heroConfig, t)}>
        {routeKey === 'home' ? <HomeActions booking={booking} locale={locale} t={t} /> : undefined}
      </PageHero>
      <div className="preview">
        <span>{t('preview')}</span>
        <Controls locale={locale} />
      </div>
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
        <LocaleNavigation locale={locale} routeKey={routeKey} />
        {booking}
      </div>
      <PracticeNavigation
        currentRoute={routeKey}
        labels={
          new Map([
            ['treatments', t('treatments')],
            ['feet', t('feet')],
            ['hands', t('hands')],
            ['massage', t('massage')],
            ['prices', t('prices')],
            ['gifts', t('gifts')],
            ['about', t('about')],
            ['contact', t('contact')],
          ])
        }
        locale={locale}
      />
    </header>
  );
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
  return (
    <a className="button primary" href={practice.tel}>
      {label} ↗
    </a>
  );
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

/*** Localize centralized hero configuration for the ZORA Carousel boundary. */
function localizeHeroSlides(
  config: PageHeroConfig[RouteKey],
  t: Translation,
): readonly PageHeroSlide[] {
  return config.slides.map((slide) => ({
    key: slide.key,
    title: t(slide.titleKey),
    description: slide.descriptionKey ? t(slide.descriptionKey) : undefined,
    image: slide.image
      ? { src: slide.image.src, alt: t(slide.image.altKey), position: slide.image.position }
      : undefined,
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
        <a href={practice.tel}>{practice.phone}</a>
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
          Design &amp; development by{' '}
          <a href="https://ankhorage.com/">
            <strong>ankhorage.com</strong>
          </a>
        </p>
      </div>
    </footer>
  );
}
