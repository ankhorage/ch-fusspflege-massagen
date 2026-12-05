'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { getRouteHref, type Locale, navigation, type RouteKey } from '../constants/catalogue';

export type NavigationLabel =
  'treatments' | 'feet' | 'hands' | 'massage' | 'prices' | 'gifts' | 'about' | 'contact';

/*** Render an accessible hierarchical practice navigation for every viewport. */
export default function PracticeNavigation({
  locale,
  currentRoute,
  labels,
  menuLabel,
  navigationLabel,
}: {
  locale: Locale;
  currentRoute: RouteKey;
  labels: ReadonlyMap<NavigationLabel, string>;
  menuLabel: string;
  navigationLabel: string;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const treatmentsButtonRef = useRef<HTMLButtonElement>(null);

  useNavigationDismissal(navigationRef, treatmentsButtonRef, setIsMenuOpen, setIsTreatmentsOpen);

  return (
    <nav ref={navigationRef} aria-label={navigationLabel}>
      <button
        aria-controls="main-navigation-list"
        aria-expanded={isMenuOpen}
        className="navigation-menu-button"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        type="button"
      >
        {menuLabel}
      </button>
      <NavigationList
        currentRoute={currentRoute}
        isMenuOpen={isMenuOpen}
        isTreatmentsOpen={isTreatmentsOpen}
        labels={labels}
        locale={locale}
        onCloseMenu={() => setIsMenuOpen(false)}
        onCloseTreatments={() => setIsTreatmentsOpen(false)}
        onToggleTreatments={() => setIsTreatmentsOpen((isOpen) => !isOpen)}
        treatmentsButtonRef={treatmentsButtonRef}
      />
    </nav>
  );
}

/*** Close the navigation when focus leaves its interaction boundary. */
function useNavigationDismissal(
  navigationRef: React.RefObject<HTMLElement | null>,
  treatmentsButtonRef: React.RefObject<HTMLButtonElement | null>,
  setIsMenuOpen: (isOpen: boolean) => void,
  setIsTreatmentsOpen: (isOpen: boolean) => void,
) {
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
  }, [navigationRef, setIsMenuOpen, setIsTreatmentsOpen, treatmentsButtonRef]);
}

interface NavigationListProps {
  currentRoute: RouteKey;
  isMenuOpen: boolean;
  isTreatmentsOpen: boolean;
  labels: ReadonlyMap<NavigationLabel, string>;
  locale: Locale;
  onCloseMenu: () => void;
  onCloseTreatments: () => void;
  onToggleTreatments: () => void;
  treatmentsButtonRef: React.RefObject<HTMLButtonElement | null>;
}

/*** Render the top-level links and the treatments subnavigation. */
function NavigationList({
  currentRoute,
  isMenuOpen,
  isTreatmentsOpen,
  labels,
  locale,
  onCloseMenu,
  onCloseTreatments,
  onToggleTreatments,
  treatmentsButtonRef,
}: NavigationListProps) {
  return (
    <ul
      className={isMenuOpen ? 'navigation-list is-open' : 'navigation-list'}
      id="main-navigation-list"
    >
      {navigation.map((item) =>
        'children' in item ? (
          <TreatmentNavigationItem
            currentRoute={currentRoute}
            isOpen={isTreatmentsOpen}
            key={item.key}
            label={labels.get(item.labelKey) ?? ''}
            labels={labels}
            locale={locale}
            onClose={() => {
              onCloseMenu();
              onCloseTreatments();
            }}
            onToggle={onToggleTreatments}
            routes={item.children}
            triggerRef={treatmentsButtonRef}
          />
        ) : (
          <li key={item.key}>
            <NavigationLink
              currentRoute={currentRoute}
              label={labels.get(item.labelKey) ?? ''}
              locale={locale}
              onClick={onCloseMenu}
              route={item.key}
            />
          </li>
        ),
      )}
    </ul>
  );
}

interface TreatmentNavigationItemProps {
  currentRoute: RouteKey;
  isOpen: boolean;
  label: string;
  labels: ReadonlyMap<NavigationLabel, string>;
  locale: Locale;
  onClose: () => void;
  onToggle: () => void;
  routes: readonly Extract<RouteKey, 'feet' | 'hands' | 'massage'>[];
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

/*** Render the expandable treatments branch. */
function TreatmentNavigationItem({
  currentRoute,
  isOpen,
  label,
  labels,
  locale,
  onClose,
  onToggle,
  routes,
  triggerRef,
}: TreatmentNavigationItemProps) {
  const isActive = routes.includes(currentRoute as (typeof routes)[number]);
  return (
    <li className="navigation-group">
      <button
        aria-controls="treatments-navigation-list"
        aria-expanded={isOpen}
        className={isActive ? 'is-active' : undefined}
        onClick={onToggle}
        ref={triggerRef}
        type="button"
      >
        {label}
      </button>
      <ul
        className={isOpen ? 'navigation-sublist is-open' : 'navigation-sublist'}
        id="treatments-navigation-list"
      >
        {routes.map((route) => (
          <li key={route}>
            <NavigationLink
              currentRoute={currentRoute}
              label={labels.get(route) ?? ''}
              locale={locale}
              onClick={onClose}
              route={route}
            />
          </li>
        ))}
      </ul>
    </li>
  );
}

/*** Render one localized navigation destination. */
function NavigationLink({
  currentRoute,
  label,
  locale,
  onClick,
  route,
}: {
  currentRoute: RouteKey;
  label: string;
  locale: Locale;
  onClick: () => void;
  route: RouteKey;
}) {
  return (
    <Link
      aria-current={currentRoute === route ? 'page' : undefined}
      href={getRouteHref(locale, route)}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
