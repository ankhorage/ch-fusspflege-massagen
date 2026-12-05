import type { RouteKey } from './catalogue';
import type { resources } from './translations';

type TranslationKey = keyof (typeof resources)['de']['translation'];

interface PageHeroSlideConfig {
  key: string;
  image: {
    src: string;
    altKey: TranslationKey;
    position: string;
  };
}

interface PageHeroRouteConfig {
  titleKey: TranslationKey;
  descriptionKey?: TranslationKey;
  slides: readonly PageHeroSlideConfig[];
}

export type PageHeroConfig = Record<RouteKey, PageHeroRouteConfig>;

/*** Define static copy and animated image media for every page hero. */
const pageHeroConfig: PageHeroConfig = {
  home: {
    titleKey: 'headline',
    descriptionKey: 'intro',
    slides: [
      heroSlide('home-wellness', '/images/carousel/home/01-wellness.webp', 'headline'),
      heroSlide('home-foot-care', '/images/carousel/home/02-foot-care.webp', 'headline'),
      heroSlide('home-back-massage', '/images/carousel/home/03-back-massage.webp', 'headline'),
    ],
  },
  feet: {
    titleKey: 'feet',
    descriptionKey: 'feetText',
    slides: [
      heroSlide(
        'feet-professional-care',
        '/images/carousel/foot-care/01-professional-care.webp',
        'feet',
      ),
      heroSlide('feet-foot-bath', '/images/carousel/foot-care/02-foot-bath.webp', 'feet'),
      heroSlide(
        'feet-finished-pedicure',
        '/images/carousel/foot-care/03-finished-pedicure.webp',
        'feet',
      ),
      heroSlide(
        'feet-pedicure-detail',
        '/images/carousel/foot-care/04-pedicure-detail.webp',
        'feet',
      ),
      heroSlide('feet-nail-care', '/images/carousel/foot-care/05-nail-care.webp', 'feet'),
      heroSlide(
        'feet-professional-pedicure',
        '/images/carousel/foot-care/06-professional-pedicure.webp',
        'feet',
      ),
      heroSlide(
        'feet-floral-foot-bath',
        '/images/carousel/foot-care/07-floral-foot-bath.webp',
        'feet',
      ),
      heroSlide(
        'feet-relaxing-foot-bath',
        '/images/carousel/foot-care/08-relaxing-foot-bath.webp',
        'feet',
      ),
    ],
  },
  hands: {
    titleKey: 'hands',
    descriptionKey: 'handsText',
    slides: [
      heroSlide('hands-nail-care', '/images/carousel/manicure/01-nail-care.webp', 'hands'),
      heroSlide('hands-hand-massage', '/images/carousel/manicure/02-hand-massage.webp', 'hands'),
      heroSlide(
        'hands-finished-manicure',
        '/images/carousel/manicure/03-finished-manicure.webp',
        'hands',
      ),
    ],
  },
  massage: {
    titleKey: 'massage',
    descriptionKey: 'massageText',
    slides: [
      heroSlide('massage-body', '/images/carousel/massage/01-body-massage.webp', 'massage'),
      heroSlide('massage-neck', '/images/carousel/massage/02-neck-massage.webp', 'massage'),
      heroSlide(
        'massage-foot-reflexology',
        '/images/carousel/massage/03-foot-reflexology.webp',
        'massage',
      ),
    ],
  },
  prices: {
    titleKey: 'prices',
    descriptionKey: 'pricesText',
    slides: [
      heroSlide('prices-wellness', '/images/carousel/prices/01-wellness-still-life.webp', 'prices'),
    ],
  },
  gifts: {
    titleKey: 'gifts',
    descriptionKey: 'giftsText',
    slides: [
      heroSlide(
        'gifts-gift-envelope',
        '/images/carousel/gifts/01-gift-envelope.webp',
        'giftsHeroImage',
      ),
    ],
  },
  about: {
    titleKey: 'about',
    descriptionKey: 'aboutText',
    slides: [
      heroSlide(
        'about-wellness-portrait',
        '/images/carousel/about/01-wellness-portrait.webp',
        'aboutWellnessPortraitImage',
      ),
      heroSlide(
        'about-treatment-preparation',
        '/images/carousel/about/02-treatment-preparation.webp',
        'aboutTreatmentPreparationImage',
      ),
      heroSlide(
        'about-personal-care',
        '/images/carousel/about/03-personal-care.webp',
        'aboutPersonalCareImage',
      ),
    ],
  },
  contact: {
    titleKey: 'contact',
    descriptionKey: 'contactText',
    slides: [
      heroSlide(
        'contact-appointment-planner',
        '/images/carousel/contact/01-appointment-planner.webp',
        'contactAppointmentPlannerImage',
      ),
      heroSlide(
        'contact-welcoming-interior',
        '/images/carousel/contact/02-welcoming-interior.webp',
        'contactWelcomingInteriorImage',
      ),
      heroSlide(
        'contact-phone-appointment',
        '/images/carousel/contact/03-phone-appointment.webp',
        'contactPhoneAppointmentImage',
      ),
    ],
  },
  legal: {
    titleKey: 'legal',
    descriptionKey: 'legalIntro',
    slides: [],
  },
  privacy: {
    titleKey: 'privacy',
    descriptionKey: 'privacyIntro',
    slides: [],
  },
};

/*** Find the centralized Carousel configuration for one known route. */
export function getPageHeroConfig(routeKey: RouteKey) {
  return Object.entries(pageHeroConfig).find(([key]) => key === routeKey)?.[1];
}

/*** Define one image-backed hero slide with localized alternative text. */
function heroSlide(key: string, src: string, altKey: TranslationKey): PageHeroSlideConfig {
  return { key, image: { src, altKey, position: 'center' } };
}
