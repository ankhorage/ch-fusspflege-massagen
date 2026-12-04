import '../globals.css';

import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import Theme from '../../features/practice/components/Theme';

const dmSans = localFont({
  src: '../fonts/dm-sans-latin-ext.woff2',
  variable: '--font-dm-sans',
  weight: '400 700',
});

const lora = localFont({
  src: '../fonts/lora-latin-ext.woff2',
  variable: '--font-lora',
  weight: '400 700',
});

const cormorantGaramond = localFont({
  src: '../fonts/cormorant-garamond-latin-ext.woff2',
  variable: '--font-cormorant-garamond',
  weight: '400 700',
});
export const metadata = {
  title: { default: 'Barbara Seitz – Fusspflege & Massagen', template: '%s | Barbara Seitz' },
  robots: { index: false, follow: false },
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
    <html lang={locale === 'de' ? 'de-CH' : 'en'} data-design="natural" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${lora.variable} ${cormorantGaramond.variable}`}>
        <Theme>{children}</Theme>
      </body>
    </html>
  );
}
