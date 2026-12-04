import '../globals.css';

import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import Theme from '../../features/practice/components/Theme';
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
      <body>
        <Theme>{children}</Theme>
      </body>
    </html>
  );
}
