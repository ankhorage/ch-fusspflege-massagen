'use client';

import { Carousel, type CarouselSlide } from '@ankhorage/zora/web/carousel';
import { ZoraProvider } from '@ankhorage/zora/web/runtime';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { type ReactNode, useState } from 'react';

export interface PageHeroSlide {
  key: string;
  title: string;
  description?: string;
  image?: {
    src: string;
    alt: string;
    position: string;
  };
}

/*** Render canonical, accessible Carousel hero content while delegating theme mode to next-themes. */
export default function PageHero({
  slides,
  children,
}: {
  slides: readonly PageHeroSlide[];
  children?: ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === 'dark' ? 'dark' : 'light';
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className="page-hero" aria-label={slides[0]?.title}>
      <ZoraProvider mode={mode}>
        <PageHeroCarousel slides={slides} activeIndex={activeIndex} onIndexChange={setActiveIndex}>
          {children}
        </PageHeroCarousel>
      </ZoraProvider>
    </section>
  );
}

/*** Configures the ZORA Carousel from localized page hero slides. */
function PageHeroCarousel({
  slides,
  activeIndex,
  onIndexChange,
  children,
}: {
  slides: readonly PageHeroSlide[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  children?: ReactNode;
}) {
  const hasMultipleSlides = slides.length > 1;
  const carouselSlides = createCarouselSlides(slides, activeIndex, children);
  return (
    <Carousel
      slides={carouselSlides}
      index={activeIndex}
      onIndexChange={onIndexChange}
      autoPlay={hasMultipleSlides}
      loop={hasMultipleSlides}
      transition="fade"
      enterDurationMs={1200}
      exitDurationMs={800}
      initialScale={1.06}
      animateOnMount={false}
      showArrows={hasMultipleSlides}
      showIndicators={hasMultipleSlides}
      showProgress={hasMultipleSlides}
      controlsStyle={{ zIndex: 2 }}
      indicatorsStyle={{ zIndex: 2 }}
      progressTrackStyle={{ zIndex: 2 }}
      renderImage={renderHeroImage(slides)}
      testID="page-hero-carousel"
    />
  );
}

/*** Maps page content into the ZORA Carousel's public slide contract. */
function createCarouselSlides(
  slides: readonly PageHeroSlide[],
  activeIndex: number,
  children?: ReactNode,
): readonly CarouselSlide[] {
  return slides.map((slide, index) => ({
    key: slide.key,
    source: slide.image?.src,
    alt: slide.image?.alt,
    content: (
      <div className="page-hero-content">
        <div className="page-hero-container">
          <div className="page-hero-copy">
            {index === activeIndex ? (
              <h1>{slide.title}</h1>
            ) : (
              <p className="page-hero-title">{slide.title}</p>
            )}
            {slide.description && <p className="lead">{slide.description}</p>}
            {index === 0 && children}
          </div>
        </div>
      </div>
    ),
  }));
}

/*** Renders an optional responsive image for each Carousel slide. */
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
