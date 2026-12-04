# Components

## default

Source: `src/app/[locale]/layout.tsx:16:1`

Render the localized document and theme provider.

Export paths: `src/app/[locale]/[[...slug]]/page.tsx`, `src/app/[locale]/layout.tsx`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `ReactNode \| undefined` | no | — |  |
| params | `Promise<{ locale: string }>` | yes | — |  |
