'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState, useSyncExternalStore } from 'react';
/*** Select design and color mode independently. */
export default function Controls({ locale }: { locale: 'de' | 'en' }) {
  const [design, setDesign] = useState(readStoredDesign);
  const mounted = useSyncExternalStore(subscribeToMount, getClientMountState, getServerMountState);
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    document.documentElement.dataset.design = design;
  }, [design]);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label>
        Design{' '}
        <select value={design} onChange={changeDesign}>
          <option value="natural">A · Natural Wellness</option>
          <option value="elegance">B · Soft Elegance</option>
          <option value="care">C · Modern Care</option>
        </select>
      </label>
      <label>
        {locale === 'de' ? 'Darstellung' : 'Appearance'}{' '}
        <select
          value={mounted ? (theme ?? 'system') : 'system'}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="system">System</option>
          <option value="light">{locale === 'de' ? 'Hell' : 'Light'}</option>
          <option value="dark">{locale === 'de' ? 'Dunkel' : 'Dark'}</option>
        </select>
      </label>
    </div>
  );

  function changeDesign(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextDesign = event.target.value;
    setDesign(nextDesign);
    localStorage.setItem('design', nextDesign);
  }
}

/*** Reads the persisted practice design after hydration. */
function readStoredDesign() {
  if (typeof window === 'undefined') return 'natural';
  const saved = localStorage.getItem('design');
  return saved && ['natural', 'elegance', 'care'].includes(saved) ? saved : 'natural';
}

/*** Registers no external mount subscription because hydration is the only transition. */
function subscribeToMount() {
  return () => undefined;
}

/*** Reports that the browser has hydrated the component. */
function getClientMountState() {
  return true;
}

/*** Keeps server rendering deterministic until client hydration. */
function getServerMountState() {
  return false;
}
