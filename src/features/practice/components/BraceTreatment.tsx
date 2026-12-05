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
    <article className="brace-chapter" id="3to">
      <header className="brace-chapter-introduction">
        <div className="brace-intro-copy">
          <p className="eyebrow">3TO®</p>
          <h2>{t('braceTitle')}</h2>
          <h3>{t('braceSystemTitle')}</h3>
          <p>{t('braceText')}</p>
          <p>{t('bracePrincipleText')}</p>
          <p className="note">{t('braceQualification')}</p>
        </div>
        <figure className="brace-principle">
          <PracticeImage name="3to-principle" alt={t('bracePrincipleCaption')} />
          <figcaption>{t('bracePrincipleCaption')}</figcaption>
        </figure>
      </header>
      <section className="brace-process" aria-labelledby="brace-process-title">
        <div className="brace-process-heading">
          <p className="eyebrow">3TO®</p>
          <h3 id="brace-process-title">{t('braceProcessTitle')}</h3>
        </div>
        <ol className="brace-phases">
          {phases.map((phase) => (
            <BracePhase key={phase.key} phase={phase} t={t} />
          ))}
        </ol>
      </section>
      <section className="brace-example">
        <div>
          <p className="eyebrow">3TO®</p>
          <h3>{t('braceExampleTitle')}</h3>
          <p>{t('braceExampleText')}</p>
        </div>
        <div className="brace-example-comparison">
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
    <li className="brace-phase">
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
    </li>
  );
}
