import { createInstance } from 'i18next';

import { resources } from './constants/translations';
/*** Create a request-local translation instance. */
export async function getTranslationAsync(locale: 'de' | 'en') {
  const instance = createInstance();
  await instance.init({ lng: locale, fallbackLng: 'de', resources });
  return instance.getFixedT(locale);
}
