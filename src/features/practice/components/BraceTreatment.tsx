import type { TFunction } from 'i18next';

import PracticeImage from './PracticeImage';

const phases = [
  {
    key: 'bracePreparation',
    images: ['3to-step-01', '3to-step-02', '3to-step-03', '3to-step-04'],
    first: 1,
  },
  { key: 'braceFitting', images: ['3to-step-05', '3to-step-06'], first: 5 },
  { key: 'braceConnection', images: ['3to-step-07', '3to-step-08'], first: 7 },
  { key: 'braceFinish', images: ['3to-step-09', '3to-step-10'], first: 9 },
] as const;

/*** Explain the 3TO treatment using the original manufacturer illustrations and localized patient information. */
export default function BraceTreatment({ t }: { t: TFunction }) {
  return (
    <article className="panel brace-chapter" id="3to">
      <p className="eyebrow">3TO®</p>
      <h2>{t('braceTitle')}</h2>
      <div className="brace-intro">
        <div>
          <h3>{t('braceSystemTitle')}</h3>
          <p>{t('braceText')}</p>
          <p>{t('bracePrincipleText')}</p>
          <p className="note">{t('braceQualification')}</p>
        </div>
        <figure>
          <PracticeImage name="3to-principle" alt={t('bracePrincipleCaption')} />
          <figcaption>{t('bracePrincipleCaption')}</figcaption>
        </figure>
      </div>
      <h3>{t('braceProcessTitle')}</h3>
      <div className="brace-phases">
        {phases.map((phase) => (
          <BracePhase phase={phase} t={t} />
        ))}
      </div>
      <section className="brace-example">
        <h3>{t('braceExampleTitle')}</h3>
        <p>{t('braceExampleText')}</p>
        <div className="comparison">
          <figure>
            <PracticeImage name="3to-example-before" alt={t('braceExampleBefore')} />
            <figcaption>{t('braceExampleBefore')}</figcaption>
          </figure>
          <figure>
            <PracticeImage name="3to-example-after" alt={t('braceExampleAfter')} />
            <figcaption>{t('braceExampleAfter')}</figcaption>
          </figure>
        </div>
        <p className="note">{t('braceSource')}</p>
      </section>
    </article>
  );
}

/*** Renders one localized phase of the 3TO treatment process. */
function BracePhase({ phase, t }: { phase: (typeof phases)[number]; t: TFunction }) {
  return (
    <section className="brace-phase">
      <h4>{t(phase.key + 'Title')}</h4>
      <p>{t(phase.key + 'Text')}</p>
      <div className="brace-photos">
        {phase.images.map((name, index) => {
          const imageNumber = phase.first + index;
          return (
            <figure key={name}>
              <PracticeImage name={name} alt={t('braceImage' + imageNumber)} />
              <figcaption>
                {t('braceImageLabel')} {imageNumber} · {t('braceImage' + imageNumber)}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
