"use client";

import { Carousel, type CarouselSlide } from "@ankhorage/zora/web/carousel";
import { ZoraProvider } from "@ankhorage/zora/web/runtime";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useState, type ReactNode } from "react";

export type PageHeroSlide = {
  key: string;
  title: string;
  description?: string;
  image?: {
    src: string;
    alt: string;
    position: string;
  };
};

/*** Render canonical, accessible Carousel hero content while delegating theme mode to next-themes. */
export default function PageHero({
  slides,
  children,
}: {
  slides: readonly PageHeroSlide[];
  children?: ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === "dark" ? "dark" : "light";
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselSlides: readonly CarouselSlide[] = slides.map(
    (slide, index) => ({
      key: slide.key,
      source: slide.image?.src,
      alt: slide.image?.alt,
      content: (
        <div className="page-hero-content">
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
      ),
    }),
  );
  const hasMultipleSlides = slides.length > 1;
  return (
    <section className="page-hero" aria-label={slides[0]?.title}>
      <ZoraProvider mode={mode}>
        <Carousel
          slides={carouselSlides}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          autoPlay={hasMultipleSlides}
          loop={hasMultipleSlides}
          transition="fade"
          enterDurationMs={1200}
          exitDurationMs={800}
          initialScale={1.06}
          animateOnMount={hasMultipleSlides}
          showArrows={hasMultipleSlides}
          showIndicators={hasMultipleSlides}
          showProgress={hasMultipleSlides}
          renderImage={(_, index) => {
            const image = slides[index]?.image;
            return image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                style={{ objectFit: "cover", objectPosition: image.position }}
              />
            ) : null;
          }}
          testID="page-hero-carousel"
        />
      </ZoraProvider>
    </section>
  );
}
