import type { TFunction } from 'i18next';

import { services } from '../constants/catalogue';

/*** Render a service price table with independent currency and numeric columns. */
export default function PriceTable({
  category,
  t,
}: {
  category: 'feet' | 'hands' | 'massage';
  t: TFunction;
}) {
  return (
    <table className="price-table" aria-label={t(category) + ' · ' + t('prices')}>
      <colgroup>
        <col />
        <col className="price-qualifier" />
        <col className="price-currency" />
        <col className="price-amount" />
      </colgroup>
      <thead className="sr-only">
        <tr>
          <th scope="col">{t('priceTreatment')}</th>
          <th scope="col">{t('priceQualifier')}</th>
          <th scope="col">{t('priceCurrency')}</th>
          <th scope="col">{t('priceAmount')}</th>
        </tr>
      </thead>
      <tbody>
        {services
          .filter((row) => row[0] === category)
          .map((row) => (
            <tr key={row[1]}>
              <th scope="row">{t(row[1])}</th>
              <td className="price-qualifier">{row.length === 4 ? t('from') : ''}</td>
              <td className="price-currency">CHF</td>
              <td className="price-amount">{row[2]}.–</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
