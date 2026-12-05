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
const pageHeroConfig: PageHeroConfig = {
  home: {
    slides: [
      heroSlide('home-wellness', 'headline', 'intro', '/images/carousel/home/01-wellness.webp'),
      heroSlide('home-foot-care', 'headline', 'intro', '/images/carousel/home/02-foot-care.webp'),
      heroSlide(
        'home-back-massage',
        'headline',
        'intro',
        '/images/carousel/home/03-back-massage.webp',
      ),
    ],
  },
  feet: {
    slides: [
      heroSlide(
        'feet-professional-care',
        'feet',
        'feetText',
        '/images/carousel/foot-care/01-professional-care.webp',
      ),
      heroSlide(
        'feet-foot-bath',
        'feet',
        'feetText',
        '/images/carousel/foot-care/02-foot-bath.webp',
      ),
      heroSlide(
        'feet-finished-pedicure',
        'feet',
        'feetText',
        '/images/carousel/foot-care/03-finished-pedicure.webp',
      ),
      heroSlide(
        'feet-pedicure-detail',
        'feet',
        'feetText',
        '/images/carousel/foot-care/04-pedicure-detail.webp',
      ),
      heroSlide(
        'feet-nail-care',
        'feet',
        'feetText',
        '/images/carousel/foot-care/05-nail-care.webp',
      ),
      heroSlide(
        'feet-professional-pedicure',
        'feet',
        'feetText',
        '/images/carousel/foot-care/06-professional-pedicure.webp',
      ),
      heroSlide(
        'feet-floral-foot-bath',
        'feet',
        'feetText',
        '/images/carousel/foot-care/07-floral-foot-bath.webp',
      ),
      heroSlide(
        'feet-relaxing-foot-bath',
        'feet',
        'feetText',
        '/images/carousel/foot-care/08-relaxing-foot-bath.webp',
      ),
    ],
  },
  hands: {
    slides: [
      heroSlide(
        'hands-nail-care',
        'hands',
        'handsText',
        '/images/carousel/manicure/01-nail-care.webp',
      ),
      heroSlide(
        'hands-hand-massage',
        'hands',
        'handsText',
        '/images/carousel/manicure/02-hand-massage.webp',
      ),
      heroSlide(
        'hands-finished-manicure',
        'hands',
        'handsText',
        '/images/carousel/manicure/03-finished-manicure.webp',
      ),
    ],
  },
  massage: {
    slides: [
      heroSlide(
        'massage-body',
        'massage',
        'massageText',
        '/images/carousel/massage/01-body-massage.webp',
      ),
      heroSlide(
        'massage-neck',
        'massage',
        'massageText',
        '/images/carousel/massage/02-neck-massage.webp',
      ),
      heroSlide(
        'massage-foot-reflexology',
        'massage',
        'massageText',
        '/images/carousel/massage/03-foot-reflexology.webp',
      ),
    ],
  },
  prices: {
    slides: [
      heroSlide(
        'prices-wellness',
        'prices',
        'pricesText',
        '/images/carousel/prices/01-wellness-still-life.webp',
      ),
    ],
  },
  gifts: {
    slides: [
      heroSlide(
        'gifts-gift-envelope',
        'gifts',
        'giftsText',
        '/images/carousel/gifts/01-gift-envelope.webp',
        'giftsHeroImage',
      ),
    ],
  },
  about: {
    slides: [
      heroSlide(
        'about-wellness-portrait',
        'about',
        'aboutText',
        '/images/carousel/about/01-wellness-portrait.webp',
        'aboutWellnessPortraitImage',
      ),
      heroSlide(
        'about-treatment-preparation',
        'about',
        'aboutText',
        '/images/carousel/about/02-treatment-preparation.webp',
        'aboutTreatmentPreparationImage',
      ),
      heroSlide(
        'about-personal-care',
        'about',
        'aboutText',
        '/images/carousel/about/03-personal-care.webp',
        'aboutPersonalCareImage',
      ),
    ],
  },
  contact: {
    slides: [
      heroSlide(
        'contact-appointment-planner',
        'contact',
        'contactText',
        '/images/carousel/contact/01-appointment-planner.webp',
        'contactAppointmentPlannerImage',
      ),
      heroSlide(
        'contact-welcoming-interior',
        'contact',
        'contactText',
        '/images/carousel/contact/02-welcoming-interior.webp',
        'contactWelcomingInteriorImage',
      ),
      heroSlide(
        'contact-phone-appointment',
        'contact',
        'contactText',
        '/images/carousel/contact/03-phone-appointment.webp',
        'contactPhoneAppointmentImage',
      ),
    ],
  },
  legal: {
    slides: [{ key: 'legal', titleKey: 'legal', descriptionKey: 'legalIntro' }],
  },
  privacy: {
    slides: [{ key: 'privacy', titleKey: 'privacy', descriptionKey: 'privacyIntro' }],
  },
};

/*** Find the centralized Carousel configuration for one known route. */
export function getPageHeroConfig(routeKey: RouteKey) {
  return Object.entries(pageHeroConfig).find(([key]) => key === routeKey)?.[1];
}

/*** Define an image-backed hero slide with a localized page label. */
function heroSlide(
  key: string,
  titleKey: TranslationKey,
  descriptionKey: TranslationKey | undefined,
  src: string,
  altKey: TranslationKey = titleKey,
): PageHeroSlideConfig {
  return { key, titleKey, descriptionKey, image: { src, altKey, position: 'center' } };
}
