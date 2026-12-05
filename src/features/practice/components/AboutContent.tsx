import type { ReactNode } from 'react';

import { type Locale, practice } from '../constants/catalogue';
import type { getTranslationAsync } from '../getTranslationAsync';
import styles from './AboutContent.module.css';
import PracticeImage from './PracticeImage';

type Translation = Awaited<ReturnType<typeof getTranslationAsync>>;

/*** Render the editorial practitioner profile, qualification timeline, and appointment invitation. */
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
    <div className={styles.profile}>
      <AboutIntroduction t={t} />
      <AboutQualifications t={t} />
      <AboutImages locale={locale} t={t} />
      <section className={styles.appointment}>
        <p>{t('contactText')}</p>
        {booking}
      </section>
    </div>
  );
}

/*** Render the practitioner's portrait and existing personal practice history. */
function AboutIntroduction({ t }: { t: Translation }) {
  return (
    <section className={styles.introduction}>
      <PracticeImage name="portrait" alt={practice.name} className={styles.portrait} />
      <div className={styles.introductionCopy}>
        <p className={styles.eyebrow}>{t('since')}</p>
        <h2>Barbara Seitz</h2>
        <p>{t('aboutText')}</p>
      </div>
    </section>
  );
}

/*** Render the original training records in their chronological order. */
function AboutQualifications({ t }: { t: Translation }) {
  return (
    <section className={styles.qualifications}>
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>{t('qualifications')}</p>
        <h2>{t('qualifications')}</h2>
      </div>
      <ol className={styles.timeline}>
        {(['training1', 'training2', 'training3', 'training4'] as const).map((training) => (
          <li key={training}>{t(training)}</li>
        ))}
      </ol>
    </section>
  );
}

/*** Render uncropped authentic certificates alongside the personal practice photograph. */
function AboutImages({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <>
      <section className={styles.certificates}>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>{t('qualifications')}</p>
          <h2>{t('qualifications')}</h2>
        </div>
        <div className={styles.certificateGrid}>
          <figure className={styles.certificate}>
            <PracticeImage
              name="certificate-diabetic-foot"
              alt={t('diabeticQualification')}
              className={styles.certificateImage}
            />
            <figcaption>{t('diabeticQualification')}</figcaption>
          </figure>
          <figure className={styles.certificate}>
            <PracticeImage
              name="certificate-3to"
              alt={t('braceQualification')}
              className={styles.certificateImage}
            />
            <figcaption>{t('braceQualification')}</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.personal}>
        <PracticeImage
          name="dogs"
          alt={locale === 'de' ? 'Zwei Hunde im Garten' : 'Two dogs in the garden'}
          className={styles.dogs}
        />
        <div>
          <p className={styles.eyebrow}>{t('about')}</p>
          <h2>Barbara Seitz</h2>
          <p>{t('aboutText')}</p>
        </div>
      </section>
    </>
  );
}
