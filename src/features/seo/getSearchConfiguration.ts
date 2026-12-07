interface SearchConfiguration {
  canonicalOrigin?: string;
  indexable: boolean;
}

interface SearchEnvironment {
  NEXT_PUBLIC_SITE_URL?: string;
  SEO_INDEXING_ENABLED?: string;
  VERCEL_ENV?: string;
}

/*** Read the fail-closed search configuration for this deployment. */
export function getSearchConfiguration(environment = readSearchEnvironment()): SearchConfiguration {
  const canonicalOrigin = getCanonicalOrigin(environment.NEXT_PUBLIC_SITE_URL);
  return {
    canonicalOrigin,
    indexable:
      environment.SEO_INDEXING_ENABLED === 'true' &&
      environment.VERCEL_ENV === 'production' &&
      canonicalOrigin !== undefined &&
      !isVercelHost(canonicalOrigin),
  };
}

/*** Read only the deployment values that govern the static search surface. */
function readSearchEnvironment(): SearchEnvironment {
  return {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    SEO_INDEXING_ENABLED: process.env.SEO_INDEXING_ENABLED,
    VERCEL_ENV: process.env.VERCEL_ENV,
  };
}

/*** Normalize one configured HTTPS origin without accepting a path or preview host. */
function getCanonicalOrigin(siteUrl: string | undefined) {
  if (siteUrl === undefined) return undefined;
  try {
    const url = new URL(siteUrl);
    return url.protocol === 'https:' && url.pathname === '/' && url.search === '' && url.hash === ''
      ? url.origin
      : undefined;
  } catch {
    return undefined;
  }
}

/*** Identify Vercel deployment aliases, which are never customer canonical origins. */
function isVercelHost(origin: string) {
  return new URL(origin).hostname.endsWith('.vercel.app');
}
