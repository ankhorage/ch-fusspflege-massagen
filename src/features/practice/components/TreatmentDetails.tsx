import type { TFunction } from 'i18next';

import BraceTreatment from './BraceTreatment';
import PracticeImage from './PracticeImage';

/*** Present patient-facing descriptions with the original practice photographs. */
export default function TreatmentDetails({
  category,
  t,
}: {
  category: 'feet' | 'hands' | 'massage';
  t: TFunction;
}) {
  const sections =
    category === 'feet'
      ? ['bath', 'paraffin', 'french']
      : category === 'hands'
        ? ['classic', 'deluxe', 'short']
        : ['reflex', 'body'];
  return (
    <section className="treatment-details">
      {sections.map((key) => (
        <article key={key} className="panel">
          <h2>{t(key + 'Title')}</h2>
          {key === 'bath' && <PracticeImage name="foot-bath" alt={t('bathTitle')} />}
          {key === 'paraffin' && <PracticeImage name="paraffin" alt={t('paraffinTitle')} />}
          {key === 'reflex' && <PracticeImage name="reflexology" alt={t('reflexTitle')} />}
          {key === 'french' && (
            <div className="comparison">
              <PracticeImage name="french-before" alt={t('frenchTitle') + ' – ' + t('before')} />
              <PracticeImage name="french-after" alt={t('frenchTitle') + ' – ' + t('after')} />
            </div>
          )}
          <p>{t(key + 'Text')}</p>
        </article>
      ))}
      {category === 'feet' && <BraceTreatment t={t} />}
    </section>
  );
}
