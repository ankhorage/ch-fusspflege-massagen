import type { TFunction } from 'i18next';
import type { ReactNode } from 'react';

import { practice } from '../constants/catalogue';
import BraceTreatment from './BraceTreatment';
import PracticeImage from './PracticeImage';
import PriceTable from './PriceTable';

/*** Compose the dedicated editorial foot-care treatment page from the approved practice content. */
export default function FootCareContent({ booking, t }: { booking: ReactNode; t: TFunction }) {
  return (
    <>
      <FootCareIntroduction t={t} />
      <FootCareSpecialties t={t} />
      <BraceTreatment t={t} />
      <FootCareVisits t={t} />
      <FootCarePricing t={t} />
      <FootCareAppointment booking={booking} t={t} />
    </>
  );
}

/*** Render the editorial foot-bath and pedicure introduction. */
function FootCareIntroduction({ t }: { t: TFunction }) {
  return (
    <section className="foot-care-introduction">
      <PracticeImage
        name="pedicure"
        alt={t('bathTitle')}
        className="practice-photo foot-care-introduction-image"
      />
      <div className="foot-care-introduction-copy">
        <p className="eyebrow">{t('feet')}</p>
        <h2>{t('bathTitle')}</h2>
        <p className="lead">{t('bathText')}</p>
      </div>
    </section>
  );
}

/*** Render the individual non-medical foot-care treatment features. */
function FootCareSpecialties({ t }: { t: TFunction }) {
  return (
    <section className="foot-care-specialties" aria-labelledby="foot-care-specialties-title">
      <div className="section-heading">
        <p className="eyebrow">{t('footCare')}</p>
        <h2 id="foot-care-specialties-title">{t('specializedCare')}</h2>
      </div>
      <div className="foot-care-feature-list">
        <ParaffinFeature t={t} />
        <FrenchFeature t={t} />
        <OtherFootCareFeature t={t} />
      </div>
    </section>
  );
}

/*** Render the approved paraffin treatment photography and existing description. */
function ParaffinFeature({ t }: { t: TFunction }) {
  return (
    <article className="foot-care-feature foot-care-feature-paraffin">
      <PracticeImage name="paraffin" alt={t('paraffinTitle')} />
      <div>
        <h3>{t('paraffinTitle')}</h3>
        <p>{t('paraffinText')}</p>
      </div>
    </article>
  );
}

/*** Render the permanent French pedicure in its original before-and-after sequence. */
function FrenchFeature({ t }: { t: TFunction }) {
  return (
    <article className="foot-care-feature foot-care-feature-french">
      <div>
        <h3>{t('frenchTitle')}</h3>
        <p>{t('frenchText')}</p>
      </div>
      <div className="comparison foot-care-french-comparison">
        <FrenchImage name="french-before" label={t('before')} t={t} />
        <FrenchImage name="french-after" label={t('after')} t={t} />
      </div>
    </article>
  );
}

/*** Render one labelled permanent French pedicure photograph. */
function FrenchImage({
  name,
  label,
  t,
}: {
  name: 'french-before' | 'french-after';
  label: string;
  t: TFunction;
}) {
  return (
    <figure>
      <PracticeImage name={name} alt={t('frenchTitle') + ' – ' + label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

/*** Render the existing prosthetic and remaining foot-care service labels without duplicating prices. */
function OtherFootCareFeature({ t }: { t: TFunction }) {
  return (
    <article className="foot-care-feature foot-care-feature-offerings">
      <PracticeImage name="foot-bath" alt={t('footCare')} />
      <div>
        <h3>{t('prosthetic')}</h3>
        <p>{t('furtherFootCare')}</p>
        <ul>
          <li>{t('footPolish')}</li>
          <li>{t('brace')}</li>
          <li>{t('braceMove')}</li>
        </ul>
      </div>
    </article>
  );
}

/*** Render the compact home-visit treatment support section. */
function FootCareVisits({ t }: { t: TFunction }) {
  return (
    <section className="foot-care-visits">
      <div>
        <p className="eyebrow">{t('feet')}</p>
        <h2>{t('visits')}</h2>
      </div>
      <p>{t('visitsText')}</p>
    </section>
  );
}

/*** Render the canonical foot-care catalogue table in its dedicated pricing section. */
function FootCarePricing({ t }: { t: TFunction }) {
  return (
    <section className="foot-care-pricing" aria-labelledby="foot-care-pricing-title">
      <div>
        <p className="eyebrow">{t('footCare')}</p>
        <h2 id="foot-care-pricing-title">{t('prices')}</h2>
        <p className="note">{t('note')}</p>
      </div>
      <PriceTable category="feet" t={t} />
    </section>
  );
}

/*** Render the full-width telephone appointment band using existing practice contact information. */
function FootCareAppointment({ booking, t }: { booking: ReactNode; t: TFunction }) {
  return (
    <section className="foot-care-appointment">
      <div className="foot-care-appointment-inner">
        <PracticeImage
          name="contact"
          alt={t('bathTitle')}
          className="practice-photo foot-care-appointment-image"
        />
        <div className="foot-care-appointment-copy">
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
