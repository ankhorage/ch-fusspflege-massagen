import type { TFunction } from 'i18next';
/*** Present treatment descriptions separately from their prices and original brochure artwork. */
export default function TreatmentDetails({category,t}:{category:'feet'|'hands'|'massage';t:TFunction}) {
 const sections=category==='feet'?['bath','paraffin','french','brace']:category==='hands'?['classic','deluxe','short']:['reflex','body'];
 return <section className="treatment-details">{sections.map(key=><article key={key} className="panel"><h2>{t(key+'Title')}</h2><p>{t(key+'Text')}</p>{key==='brace'&&<p className="note">{t('braceQualification')}</p>}</article>)}</section>;
}
