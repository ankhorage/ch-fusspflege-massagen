import type { TFunction } from 'i18next';
import type { ReactNode } from 'react';

import { practice } from '../constants/catalogue';
import styles from './MassageContent.module.css';
import PracticeImage from './PracticeImage';
import PriceTable from './PriceTable';

/*** Compose the route-specific massage page from approved practice content and photographs. */
export default function MassageContent({ booking, t }: { booking: ReactNode; t: TFunction }) {
  return (
    <>
      <MassageIntroduction t={t} />
      <MassageTreatments t={t} />
      <MassageAdditionalServices t={t} />
      <MassagePricing t={t} />
      <MassageAppointment booking={booking} t={t} />
    </>
  );
}

/*** Render the calm photographic introduction to the massage offering. */
function MassageIntroduction({ t }: { t: TFunction }) {
  return (
    <section className={styles.introduction}>
      <PracticeImage name="massage" alt={t('massage')} className={styles.introductionImage} />
      <div className={styles.introductionCopy}>
        <p className="eyebrow">{t('massage')}</p>
        <h2>{t('massage')}</h2>
        <p className="lead">{t('massageText')}</p>
      </div>
    </section>
  );
}

/*** Render the existing reflexology and intuitive body-massage descriptions. */
function MassageTreatments({ t }: { t: TFunction }) {
  return (
    <section className={styles.treatments} aria-labelledby="massage-treatments-title">
      <div className={styles.heading}>
        <p className="eyebrow">{t('massage')}</p>
        <h2 id="massage-treatments-title">{t('services')}</h2>
      </div>
      <div className={styles.treatmentList}>
        <MassageTreatment image="reflexology" text={t('reflexText')} title={t('reflexTitle')} />
        <MassageTreatment image="massage" text={t('bodyText')} title={t('bodyTitle')} />
      </div>
    </section>
  );
}

/*** Render one photographic massage treatment composition. */
function MassageTreatment({
  image,
  text,
  title,
}: {
  image: 'massage' | 'reflexology';
  text: string;
  title: string;
}) {
  return (
    <article className={styles.treatment}>
      <PracticeImage name={image} alt={title} className={styles.treatmentImage} />
      <div className={styles.treatmentCopy}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

/*** Render the remaining massage offerings as existing labels without adding medical claims. */
function MassageAdditionalServices({ t }: { t: TFunction }) {
  return (
    <section className={styles.additional} aria-labelledby="massage-additional-title">
      <p className="eyebrow">{t('massage')}</p>
      <h2 id="massage-additional-title">{t('services')}</h2>
      <ul>
        <li>{t('back')}</li>
        <li>{t('lymph')}</li>
      </ul>
    </section>
  );
}

/*** Render the canonical massage price table in its own section. */
function MassagePricing({ t }: { t: TFunction }) {
  return (
    <section className={styles.pricing} aria-labelledby="massage-pricing-title">
      <div>
        <p className="eyebrow">{t('massage')}</p>
        <h2 id="massage-pricing-title">{t('prices')}</h2>
        <p className="note">{t('note')}</p>
      </div>
      <PriceTable category="massage" t={t} />
    </section>
  );
}

/*** Render the full-width telephone appointment conclusion for massage visitors. */
function MassageAppointment({ booking, t }: { booking: ReactNode; t: TFunction }) {
  return (
    <section className={styles.appointment}>
      <div className={styles.appointmentInner}>
        <PracticeImage name="massage" alt={t('massage')} className={styles.appointmentImage} />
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
