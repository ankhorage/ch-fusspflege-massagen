import Link from 'next/link';
import { notFound } from 'next/navigation';

import Controls from '../../../features/practice/components/Controls';
import PageHero from '../../../features/practice/components/PageHero';
import PracticeNavigation from '../../../features/practice/components/PracticeNavigation';
import PracticeImage from '../../../features/practice/components/PracticeImage';
import PriceTable from '../../../features/practice/components/PriceTable';
import Reveal from '../../../features/practice/components/Reveal';
import TreatmentDetails from '../../../features/practice/components/TreatmentDetails';
import {
  getRouteHref,
  practice,
  routes,
  type Locale,
  type RouteKey,
} from '../../../features/practice/constants/catalogue';
import { pageHeroConfig } from '../../../features/practice/constants/pageHero';
import { getTranslationAsync } from '../../../features/practice/getTranslationAsync';
interface Params {
  locale: string;
  slug?: string[];
}
/*** Pre-render all localized pages. */
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale: Locale = params.locale === 'en' ? 'en' : 'de';
  return routes.map((route) => ({
    slug: route.slugs[locale] ? [route.slugs[locale]] : [],
  }));
}
/*** Render independent routes using one shared service catalogue. */
export default async function Page({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (locale !== 'de' && locale !== 'en') notFound();
  const route = routes.find((candidate) => candidate.slugs[locale] === (slug ?? []).join('/'));
  if (!route) notFound();
  const key: RouteKey = route.key;
  const t = await getTranslationAsync(locale);
  const booking = (
    <a className="button primary" href={practice.tel}>
      {t('book')} ↗
    </a>
  );
  const contact = (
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
  const heroSlides = pageHeroConfig[key].slides.map((slide) => ({
    key: slide.key,
    title: t(slide.titleKey),
    description: slide.descriptionKey ? t(slide.descriptionKey) : undefined,
    image: slide.image
      ? {
          src: slide.image.src,
          alt: t(slide.image.altKey),
          position: slide.image.position,
        }
      : undefined,
  }));
  return (
    <>
      <a className="skip" href="#main">
        {locale === 'de' ? 'Zum Inhalt' : 'Skip to content'}
      </a>
      <header>
        <div className="header-inner">
          <Link className="brand" href={getRouteHref(locale, 'home')}>
            <span className="brand-icon">✳</span>
            <span>
              <strong>Barbara Seitz</strong>
              <small>
                {t('feet')} · {t('hands')} · {t('massage')}
              </small>
            </span>
          </Link>
          <div className="locale-navigation flex gap-3 text-sm">
            <Link
              aria-current={locale === 'de' ? 'page' : undefined}
              href={getRouteHref('de', key)}
            >
              DE
            </Link>
            <Link
              aria-current={locale === 'en' ? 'page' : undefined}
              href={getRouteHref('en', key)}
            >
              EN
            </Link>
          </div>
          {booking}
        </div>
        <PracticeNavigation
          currentRoute={key}
          labels={{
            treatments: t('treatments'),
            feet: t('feet'),
            hands: t('hands'),
            massage: t('massage'),
            prices: t('prices'),
            gifts: t('gifts'),
            about: t('about'),
            contact: t('contact'),
          }}
          locale={locale}
        />
      </header>
      <PageHero slides={heroSlides}>
        {key === 'home' && (
          <div className="flex flex-wrap gap-3 mt-8">
            {booking}
            <Link className="button secondary" href={getRouteHref(locale, 'feet')}>
              {t('explore')}
            </Link>
          </div>
        )}
      </PageHero>
      <div className="preview">
        <span>{t('preview')}</span>
        <Controls locale={locale} />
      </div>
      <main id="main">
        <Reveal>
          {key === 'home' ? (
            <>
              <div className="trust">
                <span>✳ {t('since')}</span>
                <span>♡ {t('personal')}</span>
                <span>⌂ {t('visits')}</span>
              </div>
              <section className="section">
                <h2>{t('services')}</h2>
                <div className="cards">
                  {(['feet', 'hands', 'massage'] as const).map((k) => (
                    <Link className="card" href={getRouteHref(locale, k)} key={k}>
                      <PracticeImage
                        name={k === 'feet' ? 'foot-bath' : k === 'hands' ? 'manicure' : 'massage'}
                        alt=""
                        className="practice-photo card-photo"
                      />
                      <div className="p-6">
                        <h3>{t(k)}</h3>
                        <p>{t(k + 'Text')}</p>
                        <strong>{t('more')} ↗</strong>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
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
              <div className="duo">
                <section className="panel">
                  <h2>{t('visits')}</h2>
                  <p>{t('visitsText')}</p>
                </section>
                <section className="panel">
                  <h2>{t('gifts')}</h2>
                  <p>{t('giftsText')}</p>
                  <Link className="text-link" href={getRouteHref(locale, 'gifts')}>
                    {t('more')} ↗
                  </Link>
                </section>
              </div>
              <div className="editorial home-contact">
                <PracticeImage
                  name="contact"
                  alt={locale === 'de' ? 'Fussbad mit Blüten' : 'Foot bath with flowers'}
                  className="practice-photo detail-photo"
                />
                {contact}
              </div>
            </>
          ) : (
            <>
              {key === 'feet' || key === 'hands' || key === 'massage' ? (
                <section className="editorial">
                  <PracticeImage
                    name={
                      key === 'feet' ? 'pedicure' : key === 'hands' ? 'manicure-detail' : 'massage'
                    }
                    alt={t(key)}
                    className="practice-photo detail-photo"
                  />
                  <div>
                    <h2>{t('prices')}</h2>
                    <PriceTable category={key} t={t} />
                    <p className="note">{t('note')}</p>
                    {key === 'feet' && <p>{t('visitsText')}</p>}
                    {booking}
                  </div>
                </section>
              ) : key === 'prices' ? (
                <div className="duo">
                  {(['feet', 'hands', 'massage'] as const).map((k) => (
                    <section className="panel" key={k}>
                      <h2>{t(k)}</h2>
                      <PriceTable category={k} t={t} />
                    </section>
                  ))}
                  <p className="note">{t('note')}</p>
                </div>
              ) : key === 'about' ? (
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
                      {['training1', 'training2', 'training3', 'training4'].map((k) => (
                        <li key={k}>{t(k)}</li>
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
              ) : key === 'contact' ? (
                contact
              ) : key === 'legal' || key === 'privacy' ? (
                <section className="panel">
                  <p>
                    {practice.name}
                    <br />
                    {practice.street}
                    <br />
                    {practice.town}
                  </p>
                  <a href={practice.tel}>{practice.phone}</a>
                </section>
              ) : (
                <section className="editorial">
                  <div className="art portrait">
                    {key === 'gifts' ? (
                      <div className="voucher">
                        <small>Barbara Seitz</small>
                        <strong>{t('giftCard')}</strong>
                        <span>{t('giftSubtitle')}</span>
                      </div>
                    ) : (
                      '⌂'
                    )}
                  </div>
                  <div>{booking}</div>
                </section>
              )}
              {(key === 'feet' || key === 'hands' || key === 'massage') && (
                <TreatmentDetails category={key} t={t} />
              )}{' '}
              {key === 'about' && (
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
              )}{' '}
              {key === 'contact' && (
                <section className="section mt-8">
                  <PracticeImage
                    name="contact"
                    alt={locale === 'de' ? 'Fussbad mit Blüten' : 'Foot bath with flowers'}
                  />
                </section>
              )}
            </>
          )}
        </Reveal>
      </main>
      <footer>
        <div>
          <strong>Barbara Seitz</strong>
          <p>
            {practice.street} · {practice.town}
          </p>
          <a href={practice.tel}>{practice.phone}</a>
        </div>
        <div className="flex flex-wrap gap-5">
          {(['home', 'contact', 'legal', 'privacy'] as const).map((k) => (
            <Link key={k} href={getRouteHref(locale, k)}>
              {t(k)}
            </Link>
          ))}
        </div>
      </footer>
    </>
  );
}
