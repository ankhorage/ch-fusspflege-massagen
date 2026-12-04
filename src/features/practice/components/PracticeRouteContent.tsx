import Link from 'next/link';
import type { ReactNode } from 'react';

import { getRouteHref, type Locale, practice, type RouteKey } from '../constants/catalogue';
import type { getTranslationAsync } from '../getTranslationAsync';
import PracticeImage from './PracticeImage';
import PriceTable from './PriceTable';
import TreatmentDetails from './TreatmentDetails';

type Translation = Awaited<ReturnType<typeof getTranslationAsync>>;
type TreatmentRoute = Extract<RouteKey, 'feet' | 'hands' | 'massage'>;

/*** Render the home page service and practice introduction content. */
export function HomeContent({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <>
      <HomeTrust t={t} />
      <HomeServices locale={locale} t={t} />
      <HomeIntroduction locale={locale} t={t} />
      <HomePanels locale={locale} t={t} />
      <HomeContact t={t} />
    </>
  );
}

/*** Render the treatment overview and details for one service category. */
export function TreatmentContent({
  booking,
  routeKey,
  t,
}: {
  booking: ReactNode;
  routeKey: TreatmentRoute;
  t: Translation;
}) {
  const image =
    routeKey === 'feet' ? 'pedicure' : routeKey === 'hands' ? 'manicure-detail' : 'massage';
  return (
    <>
      <section className="editorial">
        <PracticeImage name={image} alt={t(routeKey)} className="practice-photo detail-photo" />
        <div>
          <h2>{t('prices')}</h2>
          <PriceTable category={routeKey} t={t} />
          <p className="note">{t('note')}</p>
          {routeKey === 'feet' ? <p>{t('visitsText')}</p> : undefined}
          {booking}
        </div>
      </section>
      <TreatmentDetails category={routeKey} t={t} />
    </>
  );
}

/*** Render all three treatment price summaries. */
export function PricesContent({ t }: { t: Translation }) {
  return (
    <div className="duo">
      {(['feet', 'hands', 'massage'] as const).map((category) => (
        <section className="panel" key={category}>
          <h2>{t(category)}</h2>
          <PriceTable category={category} t={t} />
        </section>
      ))}
      <p className="note">{t('note')}</p>
    </div>
  );
}

/*** Render the practitioner profile and qualifications. */
export function AboutContent({
  booking,
  locale,
  t,
}: {
  booking: ReactNode;
  locale: Locale;
  t: Translation;
}) {
  return (
    <>
      <AboutIntroduction booking={booking} t={t} />
      <AboutImages locale={locale} t={t} />
    </>
  );
}

/*** Render the practitioner biography and qualification summary. */
function AboutIntroduction({ booking, t }: { booking: ReactNode; t: Translation }) {
  return (
    <section className="editorial">
      <PracticeImage
        name="portrait"
        alt={practice.name}
        className="practice-photo portrait-photo"
      />
      <div>
        <h2>Barbara Seitz</h2>
        <h2>{t('qualifications')}</h2>
        <ul className="training">
          {['training1', 'training2', 'training3', 'training4'].map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
        <p className="note">
          {t('diabeticQualification')}
          <br />
          {t('braceQualification')}
        </p>
        {booking}
      </div>
    </section>
  );
}

/*** Render the practitioner's certificates and practice photograph. */
function AboutImages({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="duo">
      <PracticeImage
        name="certificate-diabetic-foot"
        alt={t('diabeticQualification')}
        className="practice-photo certificate-photo"
      />
      <PracticeImage
        name="certificate-3to"
        alt={t('braceQualification')}
        className="practice-photo certificate-photo"
      />
      <PracticeImage
        name="dogs"
        alt={locale === 'de' ? 'Zwei Hunde im Garten' : 'Two dogs in the garden'}
      />
    </section>
  );
}

/*** Render telephone contact details and the practice photograph. */
export function ContactContent({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <>
      <ContactDetails t={t} />
      <section className="section mt-8">
        <PracticeImage
          name="contact"
          alt={locale === 'de' ? 'Fussbad mit Blüten' : 'Foot bath with flowers'}
        />
      </section>
    </>
  );
}

/*** Render the gift voucher call to action. */
export function GiftContent({ booking, t }: { booking: ReactNode; t: Translation }) {
  return (
    <section className="editorial">
      <div className="art portrait">
        <div className="voucher">
          <small>Barbara Seitz</small>
          <strong>{t('giftCard')}</strong>
          <span>{t('giftSubtitle')}</span>
        </div>
      </div>
      <div>{booking}</div>
    </section>
  );
}

/*** Render the home-page practice assurances. */
function HomeTrust({ t }: { t: Translation }) {
  return (
    <div className="trust">
      <span>✳ {t('since')}</span>
      <span>♡ {t('personal')}</span>
      <span>⌂ {t('visits')}</span>
    </div>
  );
}

/*** Render the three localized service cards. */
function HomeServices({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section">
      <h2>{t('services')}</h2>
      <div className="cards">
        {(['feet', 'hands', 'massage'] as const).map((key) => (
          <Link className="card" href={getRouteHref(locale, key)} key={key}>
            <PracticeImage
              name={key === 'feet' ? 'foot-bath' : key === 'hands' ? 'manicure' : 'massage'}
              alt=""
              className="practice-photo card-photo"
            />
            <div className="p-6">
              <h3>{t(key)}</h3>
              <p>{t(key + 'Text')}</p>
              <strong>{t('more')} ↗</strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/*** Render the practitioner introduction on the home page. */
function HomeIntroduction({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="editorial">
      <PracticeImage
        name="portrait"
        alt={practice.name}
        className="practice-photo portrait-photo"
      />
      <div>
        <p className="eyebrow">{t('since')}</p>
        <h2>{t('about')}</h2>
        <p>{t('aboutText')}</p>
        <Link className="text-link" href={getRouteHref(locale, 'about')}>
          {t('more')} ↗
        </Link>
      </div>
    </section>
  );
}

/*** Render the home-visit and voucher panels. */
function HomePanels({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <div className="duo home-panels">
      <section className="panel home-panel home-visits">
        <h2>{t('visits')}</h2>
        <p>{t('visitsText')}</p>
      </section>
      <section className="panel home-panel home-gifts">
        <PracticeImage
          name="gift-envelope"
          alt={t('giftsHeroImage')}
          className="practice-photo gift-envelope"
        />
        <div className="home-gift-copy">
          <h2>{t('gifts')}</h2>
          <p>{t('giftsText')}</p>
          <Link className="text-link" href={getRouteHref(locale, 'gifts')}>
            {t('more')} ↗
          </Link>
        </div>
      </section>
    </div>
  );
}

/*** Render the home-page practice contact block. */
function HomeContact({ t }: { t: Translation }) {
  return (
    <div className="editorial home-contact">
      <PracticeImage
        name="contact"
        alt="Fussbad mit Blüten"
        className="practice-photo detail-photo"
      />
      <ContactDetails t={t} />
    </div>
  );
}

/*** Render shared appointment and location details. */
function ContactDetails({ t }: { t: Translation }) {
  return (
    <section className="contact">
      <div>
        <p className="eyebrow">{t('tag')}</p>
        <h2>{practice.name}</h2>
        <p>
          {practice.street}
          <br />
          {practice.town}
        </p>
        <p>{t('hours')}</p>
      </div>
      <div>
        <a className="phone" href={practice.tel}>
          {practice.phone}
        </a>
        <p>
          <a
            className="button secondary"
            href="https://www.google.com/maps/search/?api=1&query=R%C3%B6merhofstrasse+32+8542+Wiesendangen"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('directions')} ↗
          </a>
        </p>
      </div>
    </section>
  );
}
