interface SearchConfiguration {
  canonicalOrigin?: string;
  indexable: boolean;
}

/*** Read the fail-closed search configuration for this deployment. */
export function getSearchConfiguration(): SearchConfiguration {
  const canonicalOrigin = getCanonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  return {
    canonicalOrigin,
    indexable:
      process.env.SEO_INDEXING_ENABLED === 'true' &&
      process.env.VERCEL_ENV === 'production' &&
      canonicalOrigin !== undefined &&
      !new URL(canonicalOrigin).hostname.endsWith('.vercel.app'),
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
