import type { routes } from "./catalogue";
import type { resources } from "./translations";

type PageKey = (typeof routes)[number][0];
type TranslationKey = keyof (typeof resources)["de"]["translation"];

type PageHeroSlideConfig = {
  key: string;
  titleKey: TranslationKey;
  descriptionKey?: TranslationKey;
  image?: {
    src: string;
    altKey: TranslationKey;
    position: string;
  };
};

export type PageHeroConfig = Record<
  PageKey,
  { slides: readonly PageHeroSlideConfig[] }
>;

/*** Define the localized Carousel content for every page hero. */
export const pageHeroConfig: PageHeroConfig = {
  home: {
    slides: [{ key: "home", titleKey: "headline", descriptionKey: "intro" }],
  },
  feet: {
    slides: [{ key: "feet", titleKey: "feet", descriptionKey: "feetText" }],
  },
  hands: {
    slides: [{ key: "hands", titleKey: "hands", descriptionKey: "handsText" }],
  },
  massage: {
    slides: [
      { key: "massage", titleKey: "massage", descriptionKey: "massageText" },
    ],
  },
  visits: {
    slides: [
      { key: "visits", titleKey: "visits", descriptionKey: "visitsText" },
    ],
  },
  prices: { slides: [{ key: "prices", titleKey: "prices" }] },
  gifts: {
    slides: [{ key: "gifts", titleKey: "gifts", descriptionKey: "giftsText" }],
  },
  about: {
    slides: [{ key: "about", titleKey: "about", descriptionKey: "aboutText" }],
  },
  contact: {
    slides: [
      { key: "contact", titleKey: "contact", descriptionKey: "contactText" },
    ],
  },
  legal: {
    slides: [{ key: "legal", titleKey: "legal", descriptionKey: "legalText" }],
  },
  privacy: {
    slides: [
      { key: "privacy", titleKey: "privacy", descriptionKey: "privacyText" },
    ],
  },
};
