import type { TFunction } from 'i18next';
import PracticeImage from './PracticeImage';
/*** Present treatment descriptions separately from their prices and original brochure artwork. */
export default function TreatmentDetails({category,t}:{category:'feet'|'hands'|'massage';t:TFunction}) {
 const sections=category==='feet'?['bath','paraffin','french','brace']:category==='hands'?['classic','deluxe','short']:['reflex','body'];
 return <section className="treatment-details">{sections.map(key=><article key={key} className="panel"><h2>{t(key+'Title')}</h2>{key==='bath'&&<PracticeImage name="foot-bath" alt={t('bathTitle')}/>} {key==='paraffin'&&<PracticeImage name="paraffin" alt={t('paraffinTitle')}/>} {key==='reflex'&&<PracticeImage name="reflexology" alt={t('reflexTitle')}/>} {key==='french'&&<div className="comparison"><PracticeImage name="french-before" alt={t('frenchTitle')+' – before'}/><PracticeImage name="french-after" alt={t('frenchTitle')+' – after'}/></div>} {key==='brace'&&<PracticeImage name="3to-principle" alt={t('braceTitle')}/>}<p>{t(key+'Text')}</p>{key==='brace'&&<p className="note">{t('braceQualification')}</p>}</article>)}</section>;
}
