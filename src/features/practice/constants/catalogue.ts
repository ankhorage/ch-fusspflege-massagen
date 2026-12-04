export type Locale = 'de' | 'en';

export const routes = [
  { key: 'home', slugs: { de: '', en: '' } },
  { key: 'feet', slugs: { de: 'fusspflege', en: 'foot-care' } },
  { key: 'hands', slugs: { de: 'manicure', en: 'manicure' } },
  { key: 'massage', slugs: { de: 'massagen', en: 'massage' } },
  { key: 'prices', slugs: { de: 'preise', en: 'prices' } },
  { key: 'gifts', slugs: { de: 'gutscheine', en: 'gift-vouchers' } },
  { key: 'about', slugs: { de: 'ueber-mich', en: 'about' } },
  { key: 'contact', slugs: { de: 'kontakt', en: 'contact' } },
  { key: 'legal', slugs: { de: 'impressum', en: 'legal-notice' } },
  { key: 'privacy', slugs: { de: 'datenschutz', en: 'privacy' } },
] as const;

export type RouteKey = (typeof routes)[number]['key'];

interface NavigationItem {
  key: 'treatments' | Exclude<RouteKey, 'home' | 'legal' | 'privacy'>;
  labelKey: 'treatments' | Exclude<RouteKey, 'home' | 'legal' | 'privacy'>;
  children?: readonly Extract<RouteKey, 'feet' | 'hands' | 'massage'>[];
}

/*** Define the complete, typed main navigation hierarchy. */
export const navigation = [
  { key: 'treatments', labelKey: 'treatments', children: ['feet', 'hands', 'massage'] },
  { key: 'prices', labelKey: 'prices' },
  { key: 'gifts', labelKey: 'gifts' },
  { key: 'about', labelKey: 'about' },
  { key: 'contact', labelKey: 'contact' },
] as const satisfies readonly NavigationItem[];

/*** Build a locale-specific internal page URL. */
export function getRouteHref(locale: Locale, key: RouteKey) {
  const route = routes.find((candidate) => candidate.key === key);
  const slug = locale === 'de' ? route?.slugs.de : route?.slugs.en;
  return `/${locale}${slug ? `/${slug}` : ''}`;
}
export const services = [
  ['feet', 'footCare', 80],
  ['feet', 'combo', 130],
  ['feet', 'footPolish', 10],
  ['feet', 'prosthetic', 30, true],
  ['feet', 'footParaffin', 30],
  ['feet', 'french', 95],
  ['feet', 'brace', 80],
  ['feet', 'braceMove', 25],
  ['hands', 'classic', 55],
  ['hands', 'deluxe', 75],
  ['hands', 'short', 40],
  ['hands', 'combo', 130],
  ['hands', 'handParaffin', 25],
  ['hands', 'handPolish', 30],
  ['massage', 'reflex', 95],
  ['massage', 'lymph', 100],
  ['massage', 'body', 100],
  ['massage', 'back', 60],
] as const;
export const practice = {
  name: 'Barbara Seitz',
  street: 'Römerhofstrasse 32',
  town: '8542 Wiesendangen',
  phone: '079 310 30 11',
  tel: 'tel:+41793103011',
};
