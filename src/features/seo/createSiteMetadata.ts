import type { Metadata } from 'next';

import type { Locale, RouteKey } from '../practice/constants/catalogue';
import type { getSearchConfiguration } from './getSearchConfiguration';

interface LocalizedMetadata {
  description: string;
  title: string;
}

const metadataByRoute: Record<RouteKey, Record<Locale, LocalizedMetadata>> = {
  home: {
    de: {
      title: 'Fusspflege & Massagen in Wiesendangen',
      description:
        'Barbara Seitz: Fusspflege, Maniküre und Massagen in ruhiger, persönlicher Atmosphäre in Wiesendangen.',
    },
    en: {
      title: 'Foot care & massage in Wiesendangen',
      description:
        'Barbara Seitz offers foot care, manicure and massage in a calm, personal practice in Wiesendangen.',
    },
  },
  feet: {
    de: {
      title: 'Fusspflege',
      description:
        'Professionelle Fusspflege, Hausbesuche und 3TO-Spangentechnik bei Barbara Seitz in Wiesendangen.',
    },
    en: {
      title: 'Foot care',
      description:
        'Professional foot care, home visits and 3TO nail brace treatment with Barbara Seitz in Wiesendangen.',
    },
  },
  hands: {
    de: {
      title: 'Maniküre',
      description:
        'Klassische, kurze und luxuriöse Maniküre mit persönlicher Beratung in Wiesendangen.',
    },
    en: {
      title: 'Manicure',
      description: 'Short, classic and luxury manicure with personal advice in Wiesendangen.',
    },
  },
  massage: {
    de: {
      title: 'Massagen',
      description:
        'Fussreflexzonen-, Rücken- und klassisch-intuitive Körpermassage in Wiesendangen.',
    },
    en: {
      title: 'Massage',
      description:
        'Foot reflexology, back massage and classic intuitive body massage in Wiesendangen.',
    },
  },
  prices: {
    de: {
      title: 'Preise',
      description: 'Übersicht der Behandlungen und Preise für Fusspflege, Maniküre und Massagen.',
    },
    en: {
      title: 'Prices',
      description: 'Treatment and price overview for foot care, manicure and massage.',
    },
  },
  gifts: {
    de: {
      title: 'Gutscheine',
      description:
        'Gutscheine für Fusspflege, Maniküre und Massagen von Barbara Seitz in Wiesendangen.',
    },
    en: {
      title: 'Gift vouchers',
      description:
        'Gift vouchers for foot care, manicure and massage from Barbara Seitz in Wiesendangen.',
    },
  },
  about: {
    de: {
      title: 'Über Barbara Seitz',
      description:
        'Lernen Sie Barbara Seitz und ihre Ausbildungen für Fusspflege und Massagen kennen.',
    },
    en: {
      title: 'About Barbara Seitz',
      description: 'Learn about Barbara Seitz and her foot care and massage qualifications.',
    },
  },
  contact: {
    de: {
      title: 'Kontakt & Anfahrt',
      description:
        'Kontakt, Terminvereinbarung und Anfahrt zur Praxis von Barbara Seitz in Wiesendangen.',
    },
    en: {
      title: 'Contact & directions',
      description:
        'Contact details, appointments and directions for Barbara Seitz in Wiesendangen.',
    },
  },
  legal: {
    de: { title: 'Impressum', description: 'Impressum der Praxis Barbara Seitz in Wiesendangen.' },
    en: { title: 'Legal notice', description: 'Legal notice for Barbara Seitz in Wiesendangen.' },
  },
  privacy: {
    de: {
      title: 'Datenschutzerklärung',
      description: 'Datenschutzerklärung der Praxis Barbara Seitz.',
    },
    en: { title: 'Privacy policy', description: 'Privacy policy for Barbara Seitz.' },
  },
};

/*** Create localized canonical, language and social metadata for one practice route. */
export function createSiteMetadata({
  configuration,
  locale,
  routeKey,
  routePath,
}: {
  configuration: ReturnType<typeof getSearchConfiguration>;
  locale: Locale;
  routeKey: RouteKey;
  routePath: Record<Locale, string>;
}): Metadata {
  const localizedMetadata = Object.entries(metadataByRoute).find(([key]) => key === routeKey)?.[1];
  if (localizedMetadata === undefined) throw new Error(`Missing metadata for ${routeKey}.`);
  const content = locale === 'de' ? localizedMetadata.de : localizedMetadata.en;
  const localizedPath = locale === 'de' ? routePath.de : routePath.en;
  const canonical = createAbsoluteUrl(configuration.canonicalOrigin, localizedPath);
  return {
    title: content.title,
    description: content.description,
    alternates: canonical
      ? {
          canonical,
          languages: {
            'de-CH': createAbsoluteUrl(configuration.canonicalOrigin, routePath.de),
            en: createAbsoluteUrl(configuration.canonicalOrigin, routePath.en),
            'x-default': createAbsoluteUrl(configuration.canonicalOrigin, routePath.de),
          },
        }
      : undefined,
    openGraph: {
      type: 'website',
      locale: locale === 'de' ? 'de_CH' : 'en_US',
      url: canonical,
      title: content.title,
      description: content.description,
      siteName: 'Barbara Seitz',
    },
    robots: { index: configuration.indexable, follow: configuration.indexable },
  };
}

/*** Join a verified origin and localized route into one public URL. */
function createAbsoluteUrl(origin: string | undefined, path: string) {
  return origin ? new URL(path, origin).toString() : undefined;
}
