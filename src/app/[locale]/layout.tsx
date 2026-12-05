import '../globals.css';

import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { getSearchConfiguration } from '../../features/seo/getSearchConfiguration';
import Theme from '../../features/practice/components/Theme';

const dmSans = localFont({
  src: '../fonts/dm-sans-latin.woff2',
  variable: '--font-dm-sans',
  weight: '400 700',
});

const lora = localFont({
  src: '../fonts/lora-latin.woff2',
  variable: '--font-lora',
  weight: '400 700',
});

const cormorantGaramond = localFont({
  src: '../fonts/cormorant-garamond-latin.woff2',
  variable: '--font-cormorant-garamond',
  weight: '400 700',
});
export const metadata = {
  title: { default: 'Barbara Seitz – Fusspflege & Massagen', template: '%s | Barbara Seitz' },
  robots: {
    index: getSearchConfiguration().indexable,
    follow: getSearchConfiguration().indexable,
  },
};
/*** Generate both supported language roots. */
export function generateStaticParams() {
  return [{ locale: 'de' }, { locale: 'en' }];
}
/*** Render the localized document and theme provider. */
export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'de' && locale !== 'en') notFound();
  return (
    <html
      className={`${dmSans.variable} ${lora.variable} ${cormorantGaramond.variable}`}
      lang={locale === 'de' ? 'de-CH' : 'en'}
      data-design="natural"
      suppressHydrationWarning
    >
      <body>
        <Theme>{children}</Theme>
      </body>
    </html>
  );
}
