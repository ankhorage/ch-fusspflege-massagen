import type { RouteKey } from './catalogue';
import type { resources } from './translations';

type TranslationKey = keyof (typeof resources)['de']['translation'];

interface PageHeroSlideConfig {
  key: string;
  titleKey: TranslationKey;
  descriptionKey?: TranslationKey;
  image?: {
    src: string;
    altKey: TranslationKey;
    position: string;
  };
}

export type PageHeroConfig = Record<RouteKey, { slides: readonly PageHeroSlideConfig[] }>;

/*** Define the localized Carousel content for every page hero. */
export const pageHeroConfig: PageHeroConfig = {
  home: {
    slides: [{ key: 'home', titleKey: 'headline', descriptionKey: 'intro' }],
  },
  feet: {
    slides: [{ key: 'feet', titleKey: 'feet', descriptionKey: 'feetText' }],
  },
  hands: {
    slides: [{ key: 'hands', titleKey: 'hands', descriptionKey: 'handsText' }],
  },
  massage: {
    slides: [{ key: 'massage', titleKey: 'massage', descriptionKey: 'massageText' }],
  },
  prices: { slides: [{ key: 'prices', titleKey: 'prices' }] },
  gifts: {
    slides: [{ key: 'gifts', titleKey: 'gifts', descriptionKey: 'giftsText' }],
  },
  about: {
    slides: [{ key: 'about', titleKey: 'about', descriptionKey: 'aboutText' }],
  },
  contact: {
    slides: [{ key: 'contact', titleKey: 'contact', descriptionKey: 'contactText' }],
  },
  legal: {
    slides: [{ key: 'legal', titleKey: 'legal', descriptionKey: 'legalText' }],
  },
  privacy: {
    slides: [{ key: 'privacy', titleKey: 'privacy', descriptionKey: 'privacyText' }],
  },
};
