import { practice } from '../practice/constants/catalogue';

/*** Create factual LocalBusiness JSON-LD without medical, rating, or hours claims. */
export function createPracticeStructuredData(canonicalOrigin: string | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: practice.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: practice.street,
      postalCode: '8542',
      addressLocality: 'Wiesendangen',
      addressCountry: 'CH',
    },
    telephone: practice.phone,
    ...(canonicalOrigin ? { url: canonicalOrigin } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Practice services',
      itemListElement: ['Foot care', 'Manicure', 'Massage'].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
}
