# Security and privacy audit — 5 December 2026

## Scope and evidence

- **Audited revision:** `a1170a7486dd7d33c9b8670acf5e7362d4fbeb5e` (`origin/main` and the production deployment).
- **Production target:** `https://ch-fusspflege-massagen.vercel.app/de`.
- **Method:** source and generated-client-bundle inspection, `bun install --frozen-lockfile`, `bun pm ls --all`, an OSV `querybatch` scan of all 1,092 distinct resolved npm package/version pairs in `bun.lock`, GitHub Dependabot alert API, non-invasive HTTPS/header/redirect requests, and read-only Vercel project/deployment metadata.
- **Date:** 5 December 2026. Advisory status is time-sensitive; this report is a point-in-time assessment.

No intrusive scanning, dependency changes, infrastructure changes, or production mutations were performed.

## Result

### Confirmed P0–P3 findings

None. No remediation is authorized or included in this audit.

### Dependency assessment

The production-direct resolved packages are Next.js `16.5.0`, React and React DOM `19.3.1`, ZORA `28.8.0`, i18next `25.10.10`, Motion `12.43.0`, and next-themes `0.4.6`. The lockfile scan returned these affected resolved versions:

| Advisory                                                                                       | Resolved path                                                                       | Assessment                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GHSA-hrxw-jjj6-2g2j / CVE-2026-144292 (high), GHSA-qm7q-q8h9-jg8q / CVE-2026-140391 (moderate) | `@ankhorage/zora@28.8.0` → `react-native-enriched-html@1.3.0` → `dompurify@3.4.17`  | The bypasses require attacker-controlled HTML, DOMPurify's `SAFE_FOR_TEMPLATES`, an HTML sink, and a DOM-compiling template engine. This site has no untrusted HTML input or HTML sink; no DOMPurify or `react-native-enriched-html` match occurs in the generated client bundles. **Affected dependency, not reachable in this deployment.** Track through the ZORA owner before a future ZORA update. |
| GHSA-6jcc-5g8w-32mx / CVE-2026-63402 (moderate)                                                | `i18next@25.10.10`                                                                  | The DoS requires the non-default `addResourceBundle(..., deep: true, overwrite: true)` path with attacker-controlled nested keys. The site creates a request-local instance from the repository's static `resources` and never calls that API; i18next is not in the generated client bundles. **Not reachable.**                                                                                       |
| GHSA-r5fr-rjxr-66jc / CVE-2026-4800 (high), GHSA-xxjr-mmjv-4gpg / CVE-2025-13465 (moderate)    | `lodash@4.17.21` and `lodash-es@4.17.21` through Doctor/Paradox development tooling | The affected functions require attacker-controlled template imports or paths. These packages are not emitted into the client bundles and are reached through development tooling, not the deployed site. **Not reachable at runtime.**                                                                                                                                                                  |
| GHSA-c859-jr93-m5j4 / CVE-2026-140006 and GHSA-g3hv-75wg-m249 / CVE-2026-118764 (moderate)     | `minimatch@10.2.6` through project detection and Expo tooling                       | The advisories require attacker-controlled glob patterns in tooling. There is no runtime use in this static application; the version is not in client bundles. **Not reachable in production.**                                                                                                                                                                                                         |

The GitHub Dependabot API reported no open repository alerts. The OSV result is broader than Dependabot and includes development-only graph entries. Scanner coverage does not establish the absence of unpublished or newly issued advisories.

### Application and browser boundary

- The App Router accepts only the literal `de` and `en` locales and matches a closed route catalogue; unknown routes return `notFound()`.
- The repository contains no route handlers, API routes, forms, authentication, payment, server actions, database clients, user-generated content, `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, remote image configuration, or runtime `fetch` calls.
- All application images and fonts are local. `next/image` sources are closed local paths; `unoptimized` preserves those local image files and does not introduce remote fetching.
- External links are limited to Google Maps, Vercel's privacy notice, and ankhorage.com. Every new-tab link uses `rel="noopener noreferrer"`.
- A focused source scan found no tracked secret, private-key, token, or credential pattern. The project has no Vercel environment variables (`envs: []`, `hiddenProductionEnvCount: 0`). Image-metadata tooling (`exiftool`) was unavailable, so EXIF/XMP removal is not independently verified.

### Deployment transport and protection

- Production deployment `dpl_Gau5GTtZ6U5NHCaLsXDkKJuN1QQf` is `READY`, targets revision `a1170a7…`, and runs in Vercel region `iad1`.
- The HTTP endpoint returns a `308` redirect to HTTPS. HTTPS uses a valid `*.vercel.app` certificate issued by Google Trust Services (valid 31 October 2026 to 29 January 2027); the verified production alias includes `ch-fusspflege-massagen.vercel.app`.
- `/` returns the configured `307` redirect to `/de`; the legacy home-visit route returns a `308` to the intended localized route; an unknown route returns `404`.
- Responses include `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`. Production project metadata shows SSO protection for all non-custom-domain deployments; custom domains are deliberately public. Password protection and trusted-IP protection are disabled.
- The sampled HTML response does not set cookies. It also has no CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy` header.

The absent response headers are **optional hardening, not a confirmed P0–P3 finding** for this informational, non-authenticated site: this audit found no injection point, sensitive transaction, or privileged browser action that makes their absence presently exploitable. If headers are added later, validate a strict CSP against Next.js and the inline next-themes initialization script; do not deploy an untested CSP.

### Privacy assessment

- Generated HTML and client bundles request only same-origin Next.js assets. The Google Maps URL is an ordinary user-activated outbound link, not an embedded map or page-load request.
- Vercel Web Analytics is disabled at project level (`web_analytics_not_enabled`); no Analytics or Speed Insights packages/imports appear in the manifest, source, or generated client bundles.
- The only identified browser persistence is localStorage: next-themes stores the appearance preference and `Controls.tsx` stores the selected design. No response cookie was observed.
- The German and English privacy notices accurately describe the local preferences, absence of contact forms/accounts/payments, phone-based contact, external Google Maps link, and Vercel hosting. The Vercel statement and United States transfer disclosure are supported by the production `iad1` region and Vercel-hosted deployment.

The notices cannot prove Vercel account-level retention, subprocessors, contractual transfer safeguards, or telephone-record handling. Obtain a Swiss privacy/legal launch review and verify the controller's operational retention and processor documentation before a customer launch; this is a **launch-review dependency**, not a confirmed defect.

## Reproduction and limitations

Run `bun install --frozen-lockfile`, `bun pm ls --all`, and a current advisory scanner against `bun.lock` before release. Re-check the live headers and Vercel settings after any deployment or custom-domain change. This audit does not test Vercel account settings that were not exposed by the read-only project/deployment APIs, telephone-provider processing, DNS ownership, image EXIF/XMP metadata, or future dependency advisories.
