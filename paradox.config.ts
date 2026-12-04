import { defineParadoxConfig } from '@ankhorage/paradox';

export default defineParadoxConfig({
  mode: 'safe',
  docs: {
    description: 'Bilingual practice website for foot care, manicure and massage in Wiesendangen.',
    title: 'Fusspflege & Massagen',
  },
  output: { dir: './paradox' },
  package: {
    entrypoints: ['src/app/[locale]/layout.tsx', 'src/app/[locale]/[[...slug]]/page.tsx'],
    root: '.',
  },
});
