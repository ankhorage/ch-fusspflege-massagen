import { type NextRequest, NextResponse } from 'next/server';

import { getSearchConfiguration } from './features/seo/getSearchConfiguration';

/*** Redirect enabled production aliases to the configured canonical customer origin at the edge. */
export function proxy(request: NextRequest) {
  const { canonicalOrigin, indexable } = getSearchConfiguration();
  if (!indexable || canonicalOrigin === undefined || request.nextUrl.origin === canonicalOrigin) {
    return NextResponse.next();
  }
  return NextResponse.redirect(
    new URL(request.nextUrl.pathname + request.nextUrl.search, canonicalOrigin),
  );
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
