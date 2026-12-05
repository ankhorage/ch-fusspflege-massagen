import type { TFunction } from 'i18next';
import type { ReactNode } from 'react';

import { practice } from '../constants/catalogue';
import styles from './ManicureContent.module.css';
import PracticeImage from './PracticeImage';
import PriceTable from './PriceTable';

/*** Compose the route-specific manicure page from approved practice photography and catalogue content. */
export default function ManicureContent({ booking, t }: { booking: ReactNode; t: TFunction }) {
  return (
    <>
      <ManicureIntroduction t={t} />
      <ManicureTreatments t={t} />
      <ManicureAdditionalServices t={t} />
      <ManicurePricing t={t} />
      <ManicureAppointment booking={booking} t={t} />
    </>
  );
}

/*** Render the photographic manicure introduction. */
function ManicureIntroduction({ t }: { t: TFunction }) {
  return (
    <section className={styles.introduction}>
      <PracticeImage
        name="manicure-detail"
        alt={t('hands')}
        className={`practice-photo ${styles.introductionImage}`}
      />
      <div className={styles.introductionCopy}>
        <p className="eyebrow">{t('hands')}</p>
        <h2>{t('hands')}</h2>
        <p className="lead">{t('handsText')}</p>
      </div>
    </section>
  );
}

/*** Render the three individual manicure compositions without duplicating catalogue pricing. */
function ManicureTreatments({ t }: { t: TFunction }) {
  return (
    <section className={styles.treatments} aria-labelledby="manicure-treatments-title">
      <div className={styles.heading}>
        <p className="eyebrow">{t('hands')}</p>
        <h2 id="manicure-treatments-title">{t('services')}</h2>
      </div>
      <div className={styles.treatmentList}>
        <ManicureTreatment title={t('classicTitle')} text={t('classicText')} image="manicure" />
        <ManicureTreatment title={t('deluxeTitle')} text={t('deluxeText')} image="paraffin" />
        <ManicureTreatment title={t('shortTitle')} text={t('shortText')} />
      </div>
    </section>
  );
}

/*** Render one individually described manicure offering with optional approved photography. */
function ManicureTreatment({
  image,
  text,
  title,
}: {
  image?: 'manicure' | 'paraffin';
  text: string;
  title: string;
}) {
  return (
    <article className={styles.treatment}>
      {image ? <PracticeImage name={image} alt={title} className={styles.treatmentImage} /> : null}
      <div className={styles.treatmentCopy}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

/*** Render the remaining approved manicure service labels without adding descriptions or claims. */
function ManicureAdditionalServices({ t }: { t: TFunction }) {
  return (
    <section className={styles.additional} aria-labelledby="manicure-additional-title">
      <p className="eyebrow">{t('hands')}</p>
      <h2 id="manicure-additional-title">{t('services')}</h2>
      <ul>
        <li>{t('combo')}</li>
        <li>{t('handParaffin')}</li>
        <li>{t('handPolish')}</li>
      </ul>
    </section>
  );
}

/*** Render the canonical manicure price table in its own section. */
function ManicurePricing({ t }: { t: TFunction }) {
  return (
    <section className={styles.pricing} aria-labelledby="manicure-pricing-title">
      <div>
        <p className="eyebrow">{t('hands')}</p>
        <h2 id="manicure-pricing-title">{t('prices')}</h2>
        <p className="note">{t('note')}</p>
      </div>
      <PriceTable category="hands" t={t} />
    </section>
  );
}

/*** Render the full-width telephone appointment conclusion for manicure visitors. */
function ManicureAppointment({ booking, t }: { booking: ReactNode; t: TFunction }) {
  return (
    <section className={styles.appointment}>
      <div className={styles.appointmentInner}>
        <PracticeImage
          name="manicure-detail"
          alt={t('hands')}
          className={`practice-photo ${styles.appointmentImage}`}
        />
        <div className={styles.appointmentCopy}>
          <p className="eyebrow">{t('tag')}</p>
          <h2>{t('book')}</h2>
          <p>
            {practice.name}
            <br />
            {practice.street}
            <br />
            {practice.town}
          </p>
          <a className="phone" href={practice.tel}>
            {practice.phone}
          </a>
          {booking}
        </div>
      </div>
    </section>
  );
}
