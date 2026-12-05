import Image from 'next/image';
import type { ReactNode } from 'react';

import type { getTranslationAsync } from '../getTranslationAsync';
import { giftContentStyles } from './giftContentStyles';

type Translation = Awaited<ReturnType<typeof getTranslationAsync>>;

/*** Render the gift voucher presentation and its telephone contact action. */
export function GiftContent({ booking, t }: { booking: ReactNode; t: Translation }) {
  return (
    <section data-gift-content>
      <div className="gift-presentation">
        <div className="gift-image-frame">
          <Image
            src="/images/carousel/gifts/01-gift-envelope.webp"
            alt={t('giftsHeroImage')}
            width={1916}
            height={821}
            sizes="(max-width: 760px) 100vw, 55vw"
            className="gift-image"
          />
        </div>
        <div className="gift-copy">
          <p className="gift-name">Barbara Seitz</p>
          <h2>{t('giftCard')}</h2>
          <p className="gift-subtitle">{t('giftSubtitle')}</p>
          <p className="gift-description">{t('giftsText')}</p>
          <div className="gift-action">{booking}</div>
        </div>
      </div>
      <style>{giftContentStyles}</style>
    </section>
  );
}
