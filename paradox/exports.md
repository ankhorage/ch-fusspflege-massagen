# Public API

## default

Kind: `function`
Module: `src/app/[locale]/layout.tsx`
Source: `src/app/[locale]/layout.tsx:16:1`

Render the localized document and theme provider.

### Signatures

- `({
  children,
  params,
}: { children: ReactNode; params: Promise<{ locale: string; }>; }) => Promise<import("react").JSX.Element>`
  - {
  children,
  params,
}: `{ children: ReactNode; params: Promise<{ locale: string; }>; }`
  - returns: `Promise<import("react").JSX.Element>`

## generateStaticParams

Kind: `function`
Module: `src/app/[locale]/layout.tsx`
Source: `src/app/[locale]/layout.tsx:12:1`

Generate both supported language roots.

### Signatures

- `() => { locale: string; }[]`
  - returns: `{ locale: string; }[]`

## metadata

Kind: `value`
Module: `src/app/[locale]/layout.tsx`
Source: `src/app/[locale]/layout.tsx:7:14`
