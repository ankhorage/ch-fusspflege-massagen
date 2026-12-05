'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState, useSyncExternalStore } from 'react';

import {
  type Appearance,
  type Design,
  getNextAppearance,
  getNextDesign,
} from '../constants/controls';

interface ControlsLabels {
  appearanceDark: string;
  appearanceLight: string;
  appearanceSystem: string;
  designCare: string;
  designElegance: string;
  designNatural: string;
}

/*** Render compact controls that cycle the persistent design and appearance preferences. */
export default function Controls({ labels }: { labels: ControlsLabels }) {
  const [design, setDesign] = useState<Design>(readStoredDesign);
  const mounted = useSyncExternalStore(subscribeToMount, getClientMountState, getServerMountState);
  const { setTheme, theme } = useTheme();
  const appearance = mounted ? readAppearance(theme) : 'system';

  useEffect(() => {
    document.documentElement.dataset.design = design;
  }, [design]);

  const designLabel = getDesignLabel(design, labels);
  const appearanceLabel = getAppearanceLabel(appearance, labels);

  return (
    <div className="header-controls">
      <button
        aria-label={designLabel}
        className="header-control"
        onClick={() => changeDesign(design, setDesign)}
        title={designLabel}
        type="button"
      >
        <PaletteIcon />
      </button>
      <button
        aria-label={appearanceLabel}
        className="header-control"
        onClick={() => setTheme(getNextAppearance(appearance))}
        title={appearanceLabel}
        type="button"
      >
        <AppearanceIcon appearance={appearance} />
      </button>
    </div>
  );
}

/*** Persist and apply the next selected design. */
function changeDesign(design: Design, setDesign: (design: Design) => void) {
  const nextDesign = getNextDesign(design);
  setDesign(nextDesign);
  localStorage.setItem('design', nextDesign);
}

/*** Read the persisted practice design after hydration. */
function readStoredDesign(): Design {
  if (typeof window === 'undefined') return 'natural';
  const saved = localStorage.getItem('design');
  return saved === 'elegance' || saved === 'care' ? saved : 'natural';
}

/*** Normalize the provider theme to a supported appearance preference. */
function readAppearance(theme: string | undefined): Appearance {
  return theme === 'light' || theme === 'dark' ? theme : 'system';
}

/*** Get the localised name of the current design. */
function getDesignLabel(design: Design, labels: ControlsLabels) {
  if (design === 'elegance') return labels.designElegance;
  if (design === 'care') return labels.designCare;
  return labels.designNatural;
}

/*** Get the localised name of the current appearance preference. */
function getAppearanceLabel(appearance: Appearance, labels: ControlsLabels) {
  if (appearance === 'light') return labels.appearanceLight;
  if (appearance === 'dark') return labels.appearanceDark;
  return labels.appearanceSystem;
}

/*** Render the palette icon for the design control. */
function PaletteIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M12 3.5a8.5 8.5 0 1 0 0 17h1.2a1.8 1.8 0 0 0 0-3.6h-.7a1.5 1.5 0 0 1 0-3h2.2a4.8 4.8 0 0 0 0-9.6H12Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
      <path
        d="M7.8 10.2h.01M10.5 7.5h.01M14.5 7.5h.01M7.4 14h.01"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

/*** Render the icon that represents the selected appearance preference. */
function AppearanceIcon({ appearance }: { appearance: Appearance }) {
  if (appearance === 'light') return <SunIcon />;
  if (appearance === 'dark') return <MoonIcon />;
  return <MonitorIcon />;
}

/*** Render the light appearance icon. */
function SunIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

/*** Render the dark appearance icon. */
function MoonIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M20.5 14.8A8.5 8.5 0 0 1 9.2 3.5a8.5 8.5 0 1 0 11.3 11.3Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

/*** Render the system appearance icon. */
function MonitorIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <rect
        height="12"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
        width="17"
        x="3.5"
        y="4.5"
      />
      <path d="M9 20h6M12 16.5V20" stroke="currentColor" strokeLinecap="round" strokeWidth="1.75" />
    </svg>
  );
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
