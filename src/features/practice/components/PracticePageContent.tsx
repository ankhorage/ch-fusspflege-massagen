import type { ReactNode } from 'react';

import type { Locale, RouteKey } from '../constants/catalogue';
import type { getTranslationAsync } from '../getTranslationAsync';
import { AboutContent } from './AboutContent';
import ContactContent from './ContactContent';
import FootCareContent from './FootCareContent';
import ManicureContent from './ManicureContent';
import MassageContent from './MassageContent';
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
  if (routeKey === 'contact') return <ContactContent locale={locale} t={t} />;
  if (routeKey === 'gifts') return <GiftContent booking={booking} t={t} />;
  return <LegalContent routeKey={routeKey} />;
}

/*** Render the lightweight legal and privacy contact information. */
function LegalContent({ routeKey }: { routeKey: Extract<RouteKey, 'legal' | 'privacy'> }) {
  return (
    <section className="panel" data-route={routeKey}>
      <p>
        Barbara Seitz
        <br />
        Römerhofstrasse 32
        <br />
        8542 Wiesendangen
      </p>
      <a href="tel:+41793103011">079 310 30 11</a>
    </section>
  );
}
