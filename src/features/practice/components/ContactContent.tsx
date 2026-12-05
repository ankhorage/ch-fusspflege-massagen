import { type Locale, practice } from '../constants/catalogue';
import type { getTranslationAsync } from '../getTranslationAsync';
import styles from './ContactContent.module.css';
import PracticeImage from './PracticeImage';

type Translation = Awaited<ReturnType<typeof getTranslationAsync>>;

const directionsHref =
  'https://www.google.com/maps/search/?api=1&query=R%C3%B6merhofstrasse+32+8542+Wiesendangen';

/*** Render the route-local appointment, address, and directions composition. */
export default function ContactContent({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <div className={styles.content}>
      <section className={styles.appointment} aria-labelledby="contact-appointment-heading">
        <div className={styles.appointmentCopy}>
          <p className="eyebrow">{t('book')}</p>
          <h2 id="contact-appointment-heading">{practice.name}</h2>
          <p className={styles.introduction}>{t('contactText')}</p>
          <a className={styles.phone} href={practice.tel}>
            {practice.phone}
          </a>
          <p className={styles.hours}>{t('hours')}</p>
        </div>
        <PracticeImage
          name="contact"
          alt={locale === 'de' ? 'Fussbad mit Blüten' : 'Foot bath with flowers'}
          className={styles.appointmentImage}
        />
      </section>

      <section className={styles.directions} aria-labelledby="contact-directions-heading">
        <div>
          <p className="eyebrow">{t('tag')}</p>
          <h2 id="contact-directions-heading">{t('contact')}</h2>
          <address className={styles.address}>
            {practice.name}
            <br />
            {practice.street}
            <br />
            {practice.town}
          </address>
        </div>
        <a
          className="button secondary"
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('directions')} ↗
        </a>
      </section>

      <section className={styles.visits} aria-labelledby="contact-visits-heading">
        <p className="eyebrow">{t('feet')}</p>
        <h2 id="contact-visits-heading">{t('visits')}</h2>
        <p>{t('visitsText')}</p>
      </section>
    </div>
  );
}
