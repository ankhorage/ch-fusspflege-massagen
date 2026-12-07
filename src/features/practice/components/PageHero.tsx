'use client';

import { Carousel, type CarouselSlide } from '@ankhorage/zora/web/carousel';
import { ZoraProvider } from '@ankhorage/zora/web/runtime';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

export interface PageHeroSlide {
  key: string;
  image: {
    src: string;
    alt: string;
    position: string;
  };
}

/*** Render persistent hero copy over an image-only ZORA Carousel. */
export default function PageHero({
  title,
  description,
  slides,
  children,
  playbackLabels,
}: {
  title: string;
  description?: string;
  slides: readonly PageHeroSlide[];
  children?: ReactNode;
  playbackLabels: { pause: string; resume: string };
}) {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === 'dark' ? 'dark' : 'light';
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasMultipleSlides = slides.length > 1;
  return (
    <section className="page-hero" aria-label={title}>
      {slides.length > 0 && (
        <div className="page-hero-carousel">
          <ZoraProvider mode={mode}>
            <PageHeroCarousel
              paused={isPaused}
              prefersReducedMotion={prefersReducedMotion}
              slides={slides}
            />
          </ZoraProvider>
        </div>
      )}
      {hasMultipleSlides && !prefersReducedMotion && (
        <PageHeroPlayback
          isPaused={isPaused}
          labels={playbackLabels}
          onToggle={() => setIsPaused((paused) => !paused)}
        />
      )}
      <div className="page-hero-overlay">
        <div className="page-hero-container">
          <div className="page-hero-copy">
            <h1>{title}</h1>
            {description && <p className="lead">{description}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/*** Render the accessible user control for an automatically advancing hero. */
function PageHeroPlayback({
  isPaused,
  labels,
  onToggle,
}: {
  isPaused: boolean;
  labels: { pause: string; resume: string };
  onToggle: () => void;
}) {
  return (
    <button
      aria-label={isPaused ? labels.resume : labels.pause}
      aria-pressed={isPaused}
      className="page-hero-playback"
      onClick={onToggle}
      title={isPaused ? labels.resume : labels.pause}
      type="button"
    >
      {isPaused ? <PlayIcon /> : <PauseIcon />}
    </button>
  );
}

/*** Render the outline icon for resuming automatic hero playback. */
function PlayIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="m9 7 8 5-8 5V7Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.75" />
    </svg>
  );
}

/*** Render the outline icon for pausing automatic hero playback. */
function PauseIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="M9 7v10M15 7v10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.75" />
    </svg>
  );
}

/*** Observe the browser's reduced-motion preference for carousel playback. */
function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(query.matches);
    updatePreference();
    query.addEventListener('change', updatePreference);
    return () => query.removeEventListener('change', updatePreference);
  }, []);
  return prefersReducedMotion;
}

/*** Configure the image-only ZORA Carousel for localized hero media. */
function PageHeroCarousel({
  paused,
  prefersReducedMotion,
  slides,
}: {
  paused: boolean;
  prefersReducedMotion: boolean;
  slides: readonly PageHeroSlide[];
}) {
  const hasMultipleSlides = slides.length > 1;
  return (
    <Carousel
      slides={createCarouselSlides(slides)}
      autoPlay={hasMultipleSlides && !prefersReducedMotion}
      loop={hasMultipleSlides}
      paused={paused}
      reducedMotion={prefersReducedMotion}
      transition="fade"
      enterDurationMs={1200}
      exitDurationMs={800}
      initialScale={1.06}
      animateOnMount={false}
      showArrows={false}
      showIndicators={false}
      showProgress={hasMultipleSlides}
      controlsStyle={{ zIndex: 2 }}
      indicatorsStyle={{ zIndex: 2 }}
      progressTrackStyle={{ zIndex: 2 }}
      renderImage={renderHeroImage(slides)}
      testID="page-hero-carousel"
    />
  );
}

/*** Map localized hero images into ZORA's image-only slide contract. */
function createCarouselSlides(slides: readonly PageHeroSlide[]): readonly CarouselSlide[] {
  return slides.map((slide) => ({
    key: slide.key,
    source: slide.image.src,
    alt: slide.image.alt,
  }));
}

/*** Render optimized responsive images for the active ZORA Carousel slides. */
function renderHeroImage(slides: readonly PageHeroSlide[]) {
  return (_: unknown, index: number) => {
    const image = slides.at(index)?.image;
    return image ? (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={index === 0}
        sizes="100vw"
        style={{ objectFit: 'cover', objectPosition: image.position }}
      />
    ) : null;
  };
}
