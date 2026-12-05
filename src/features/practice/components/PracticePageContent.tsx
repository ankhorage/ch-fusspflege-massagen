import type { ReactNode } from 'react';

import { type Locale, practice, type RouteKey } from '../constants/catalogue';
import type { getTranslationAsync } from '../getTranslationAsync';
import { AboutContent } from './AboutContent';
import ContactContent from './ContactContent';
import FootCareContent from './FootCareContent';
import ManicureContent from './ManicureContent';
import MassageContent from './MassageContent';
import { PhoneLink } from './PhoneLink';
import { GiftContent, HomeContent } from './PracticeRouteContent';
import { PricesContent } from './PricesContent';
import Reveal from './Reveal';

type Translation = Awaited<ReturnType<typeof getTranslationAsync>>;

/*** Select the route-specific practice content inside the shared reveal boundary. */
export function PracticePageContent({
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
  return <Reveal>{routeContent(routeKey, locale, t, booking)}</Reveal>;
}

/*** Resolve the content owner for every supported page route. */
function routeContent(routeKey: RouteKey, locale: Locale, t: Translation, booking: ReactNode) {
  if (routeKey === 'home') return <HomeContent locale={locale} t={t} />;
  if (routeKey === 'feet') return <FootCareContent booking={booking} t={t} />;
  if (routeKey === 'hands') return <ManicureContent booking={booking} t={t} />;
  if (routeKey === 'massage') return <MassageContent booking={booking} t={t} />;
  if (routeKey === 'prices') return <PricesContent t={t} />;
  if (routeKey === 'about') return <AboutContent booking={booking} locale={locale} t={t} />;
  if (routeKey === 'contact') return <ContactContent t={t} />;
  if (routeKey === 'gifts') return <GiftContent booking={booking} t={t} />;
  return <LegalContent routeKey={routeKey} t={t} />;
}

/*** Render the localized legal notice or complete privacy policy. */
function LegalContent({
  routeKey,
  t,
}: {
  routeKey: Extract<RouteKey, 'legal' | 'privacy'>;
  t: Translation;
}) {
  return routeKey === 'privacy' ? <PrivacyContent t={t} /> : <LegalNotice t={t} />;
}

/*** Render the localized legal notice with canonical practice details. */
function LegalNotice({ t }: { t: Translation }) {
  return (
    <section className="panel legal-content" data-route="legal">
      <p>{t('legalIntro')}</p>
      <PracticeAddress t={t} />
    </section>
  );
}

/*** Render the supplied localized privacy content in semantic sections. */
function PrivacyContent({ t }: { t: Translation }) {
  return (
    <section className="panel legal-content" data-route="privacy">
      <p>{t('privacyIntro')}</p>
      <section>
        <h2>{t('privacyController')}</h2>
        <PracticeAddress t={t} />
      </section>
      <section>
        <h2>{t('privacyHosting')}</h2>
        <p>{t('privacyHostingText')}</p>
        <p>{t('privacyTransfer')}</p>
        <p>
          {t('privacyVercel')}{' '}
          <a
            href="https://vercel.com/legal/privacy-notice"
            rel="noopener noreferrer"
            target="_blank"
          >
            vercel.com/legal/privacy-notice
          </a>
        </p>
      </section>
      <PrivacySection heading={t('privacyPreferences')} text={t('privacyPreferencesText')} />
      <PrivacySection heading={t('privacyContact')} text={t('privacyContactText')} />
      <PrivacySection heading={t('privacyExternalLinks')} text={t('privacyExternalLinksText')} />
      <section>
        <h2>{t('privacyRights')}</h2>
        <p>{t('privacyRightsText')}</p>
        <p>{t('privacyRightsContact')}</p>
      </section>
    </section>
  );
}

/*** Render one named privacy-policy section. */
function PrivacySection({ heading, text }: { heading: string; text: string }) {
  return (
    <section>
      <h2>{heading}</h2>
      <p>{text}</p>
    </section>
  );
}

/*** Render canonical practice contact data without duplicating the telephone destination. */
function PracticeAddress({ t }: { t: Translation }) {
  return (
    <address>
      {practice.name}
      <br />
      {practice.street}
      <br />
      {practice.town}
      <br />
      {t('country')}
      <br />
      {t('telephone')}: <PhoneLink />
    </address>
  );
}
