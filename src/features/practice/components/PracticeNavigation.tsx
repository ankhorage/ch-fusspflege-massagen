'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { getRouteHref, navigation, type Locale, type RouteKey } from '../constants/catalogue';

type NavigationLabel =
  'treatments' | 'feet' | 'hands' | 'massage' | 'prices' | 'gifts' | 'about' | 'contact';

/*** Render an accessible hierarchical practice navigation for every viewport. */
export default function PracticeNavigation({
  locale,
  currentRoute,
  labels,
}: {
  locale: Locale;
  currentRoute: RouteKey;
  labels: Record<NavigationLabel, string>;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const treatmentsButtonRef = useRef<HTMLButtonElement>(null);
  const isTreatmentsActive = ['feet', 'hands', 'massage'].includes(currentRoute);

  useEffect(() => {
    const closeOnOutsidePointer = (event: MouseEvent) => {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        setIsTreatmentsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsTreatmentsOpen(false);
        treatmentsButtonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <nav ref={navigationRef} aria-label={locale === 'de' ? 'Hauptnavigation' : 'Main navigation'}>
      <button
        aria-controls="main-navigation-list"
        aria-expanded={isMenuOpen}
        className="navigation-menu-button"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        type="button"
      >
        {locale === 'de' ? 'Menü' : 'Menu'}
      </button>
      <ul
        className={isMenuOpen ? 'navigation-list is-open' : 'navigation-list'}
        id="main-navigation-list"
      >
        {navigation.map((item) =>
          'children' in item ? (
            <li className="navigation-group" key={item.key}>
              <button
                aria-controls="treatments-navigation-list"
                aria-expanded={isTreatmentsOpen}
                className={isTreatmentsActive ? 'is-active' : undefined}
                onClick={() => setIsTreatmentsOpen((isOpen) => !isOpen)}
                ref={treatmentsButtonRef}
                type="button"
              >
                {labels[item.labelKey]}
              </button>
              <ul
                className={isTreatmentsOpen ? 'navigation-sublist is-open' : 'navigation-sublist'}
                id="treatments-navigation-list"
              >
                {item.children.map((child) => (
                  <li key={child}>
                    <Link
                      aria-current={currentRoute === child ? 'page' : undefined}
                      href={getRouteHref(locale, child)}
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsTreatmentsOpen(false);
                      }}
                    >
                      {labels[child]}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={item.key}>
              <Link
                aria-current={currentRoute === item.key ? 'page' : undefined}
                href={getRouteHref(locale, item.key)}
                onClick={() => setIsMenuOpen(false)}
              >
                {labels[item.labelKey]}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
