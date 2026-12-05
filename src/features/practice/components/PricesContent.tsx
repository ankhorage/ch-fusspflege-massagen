import type { TFunction } from 'i18next';

import { practice } from '../constants/catalogue';
import PriceTable from './PriceTable';

type PriceCategory = 'feet' | 'hands' | 'massage';

/*** Render the consolidated editorial treatment price overview and telephone appointment details. */
export function PricesContent({ t }: { t: TFunction }) {
  return (
    <div className="price-overview">
      <PriceSection category="feet" t={t} />
      <PriceSection category="hands" t={t} />
      <PriceSection category="massage" t={t} />
      <p className="note">{t('note')}</p>
      <Appointment t={t} />
      <style>{priceStyles}</style>
    </div>
  );
}

/*** Render one canonical treatment category in its editorial price-list section. */
function PriceSection({ category, t }: { category: PriceCategory; t: TFunction }) {
  return (
    <section
      className="price-section"
      data-category={category}
      aria-labelledby={`${category}-prices`}
    >
      <div className="section-heading">
        <p className="section-number" aria-hidden="true">
          {category === 'feet' ? '01' : category === 'hands' ? '02' : '03'}
        </p>
        <h2 id={`${category}-prices`}>{t(category)}</h2>
      </div>
      <div className="table-wrap">
        <PriceTable category={category} t={t} />
      </div>
    </section>
  );
}

/*** Render the existing telephone appointment information after the complete price list. */
function Appointment({ t }: { t: TFunction }) {
  return (
    <section className="appointment" aria-labelledby="price-appointment-title">
      <p className="appointment-label">{t('tag')}</p>
      <h2 id="price-appointment-title">{t('book')}</h2>
      <a className="phone" href={practice.tel}>
        {practice.phone}
      </a>
    </section>
  );
}

const priceStyles = `
  .price-overview { display: grid; gap: clamp(3.5rem, 8vw, 7rem); min-width: 0; padding-block: clamp(2.25rem, 6vw, 5rem); }
  .price-section { display: grid; grid-template-columns: minmax(9rem, .55fr) minmax(0, 1.45fr); gap: clamp(1.5rem, 5vw, 6rem); align-items: start; min-width: 0; padding-top: clamp(1.5rem, 3vw, 2.5rem); border-top: 1px solid var(--line); }
  .section-heading { display: flex; align-items: baseline; gap: .85rem; }
  .price-overview .section-heading h2, .price-overview .appointment h2 { margin: 0; }
  .price-overview .section-number, .price-overview .appointment-label { margin: 0; color: var(--accent); font-size: var(--text-eyebrow); font-weight: 700; letter-spacing: .15em; line-height: 1.2; }
  .table-wrap { min-width: 0; }
  .price-overview .table-wrap .price-table { margin: 0; }
  .price-section[data-category='hands'] { grid-template-columns: minmax(0, 1.3fr) minmax(9rem, .7fr); padding: clamp(1.5rem, 3vw, 2.5rem) clamp(0rem, 5vw, 5rem); border-block: 1px solid var(--line); border-top: 0; }
  .price-section[data-category='hands'] .section-heading { grid-column: 2; grid-row: 1; }
  .price-section[data-category='hands'] .table-wrap { grid-column: 1; grid-row: 1; }
  .price-section[data-category='massage'] { grid-template-columns: minmax(0, 1.45fr) minmax(9rem, .55fr); }
  .price-section[data-category='massage'] .section-heading { justify-content: flex-end; text-align: right; }
  .price-overview .note { max-width: 62ch; margin: calc(clamp(3.5rem, 8vw, 7rem) * -.45) 0 0; color: var(--muted); font-size: var(--text-small); }
  .price-overview .appointment { display: grid; justify-items: start; gap: .4rem; padding-top: clamp(1.75rem, 4vw, 3.25rem); border-top: 1px solid var(--line); }
  .price-overview .phone { color: var(--accent-strong); font-family: var(--font-heading); font-size: var(--text-h3); font-weight: 600; text-decoration-color: var(--accent); text-decoration-thickness: 1px; text-underline-offset: .2em; }
  @media (max-width: 640px) { .price-overview { gap: 3.5rem; padding-block: 2.5rem; } .price-section, .price-section[data-category='hands'], .price-section[data-category='massage'] { display: block; padding-inline: 0; } .price-section[data-category='hands'] { padding-block: 1.5rem; } .section-heading, .price-section[data-category='massage'] .section-heading { justify-content: flex-start; margin-bottom: 1.25rem; text-align: left; } .price-overview .table-wrap .price-table { font-size: .875rem; } }
`;
