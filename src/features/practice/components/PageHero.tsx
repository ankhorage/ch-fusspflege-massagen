'use client';

import { Carousel, type CarouselSlide } from '@ankhorage/zora/web/carousel';
import { ZoraProvider } from '@ankhorage/zora/web/runtime';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import type { ReactNode } from 'react';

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
}: {
  title: string;
  description?: string;
  slides: readonly PageHeroSlide[];
  children?: ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === 'dark' ? 'dark' : 'light';
  return (
    <section className="page-hero" aria-label={title}>
      {slides.length > 0 && (
        <div className="page-hero-carousel">
          <ZoraProvider mode={mode}>
            <PageHeroCarousel slides={slides} />
          </ZoraProvider>
        </div>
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

/*** Configure the image-only ZORA Carousel for localized hero media. */
function PageHeroCarousel({ slides }: { slides: readonly PageHeroSlide[] }) {
  const hasMultipleSlides = slides.length > 1;
  return (
    <Carousel
      slides={createCarouselSlides(slides)}
      autoPlay={hasMultipleSlides}
      loop={hasMultipleSlides}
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
