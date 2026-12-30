"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

// Every slide has one drawing per screen shape. The <picture> element below picks
// the variant whose proportions match the screen; the same breakpoints size the
// slider box in globals.css ("Hero slider: art direction").
const VARIANTS = [
  { file: "mobil-kucuk", width: 750, height: 1000, media: "(orientation: portrait) and (max-width: 400px)" },
  { file: "mobil-buyuk", width: 860, height: 1040, media: "(orientation: portrait) and (max-width: 767px)" },
  { file: "tablet-dikey", width: 1120, height: 1536, media: "(orientation: portrait)" },
  { file: "ek-olcu", width: 1440, height: 960, media: "(max-aspect-ratio: 13/10)" },
  { file: "tablet-yatay", width: 2048, height: 1280, media: "(max-aspect-ratio: 3/2)" },
] as const;
const DESKTOP = { file: "masaustu", width: 2560, height: 1280 } as const;

const images = [
  { folder: "01-giris", alt: "Sastrust" },
  { folder: "02-yaka-makas", alt: "Gömlek yaka ve terzi malzemeleri" },
  { folder: "03-gomlek", alt: "Beyaz gömlek" },
  { folder: "04-kol-manset", alt: "Gömlek manşeti" },
  { folder: "05-ofis-yaka-duvari", alt: "Sastrust yaka koleksiyonu" },
];

// Every slide's title, rule and paragraph share one standard (globals.css "Hero slide text standard").
// Only position, alignment and colour change per slide: --light = white text on a dark photo, --center = centred,
// --justify = each paragraph line stretched to the longest one; --lead = first line stands alone, left aligned.
const COPY_STYLE: Record<number, string> = {
  0: " hero-slide__copy--justify hero-slide__copy--lead",
  1: " hero-slide__copy--light hero-slide__copy--justify hero-slide__copy--lead",
  2: " hero-slide__copy--center",
  3: " hero-slide__copy--light",
  4: " hero-slide__copy--light hero-slide__copy--justify",
};

// How long each slide stays on screen before moving on (ms).
const SLIDE_DURATION = 10000;
// Keep in step with .hero-slider__track transition in globals.css.
const TRANSITION_DURATION = 1800;

const slideSrc = (folder: string, file: string) => `/components/hero/slides/${folder}/${file}.webp`;

function SlidePicture({ folder, alt, first }: { folder: string; alt: string; first: boolean }) {
  const common = { alt, sizes: "100vw", quality: 85 };
  const sources = VARIANTS.map((variant) => ({
    media: variant.media,
    srcSet: getImageProps({ ...common, src: slideSrc(folder, variant.file), width: variant.width, height: variant.height }).props.srcSet,
  }));
  const { props: imgProps } = getImageProps({
    ...common,
    src: slideSrc(folder, DESKTOP.file),
    width: DESKTOP.width,
    height: DESKTOP.height,
    priority: first,
    loading: first ? undefined : "eager",
  });

  return (
    <picture className="hero-slide__picture">
      {sources.map((source) => <source key={source.media} media={source.media} srcSet={source.srcSet} />)}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...imgProps} className="hero-slide__full-image" fetchPriority={first ? "high" : "low"} draggable={false} />
    </picture>
  );
}

export default function HeroSection({ slides }: { slides: { imageUrl: string; imageAlt: string; logoUrl: string; titleLines: string[]; bodyLines: string[]; bodyParagraphs?: string[]; variant?: string; eyebrow?: string; tagline?: string[] }[] }) {
  // The track holds a copy of the last slide before the first and a copy of the first
  // after the last, so the slider always moves forward: after the last slide it slides
  // on to the first-slide copy, then jumps (without animation) to the real first slide.
  const count = images.length;
  const [position, setPosition] = useState(1); // 1..count are the real slides
  const [animate, setAnimate] = useState(true);
  const start = useRef<number | null>(null);
  const distance = useRef(0);
  const activeIndex = (position - 1 + count) % count;

  const goTo = (next: number) => {
    setAnimate(true);
    setPosition(Math.min(Math.max(next, 0), count + 1));
  };
  const move = (step: number) => goTo(position + step);

  const isOnCopy = position === 0 || position === count + 1;
  const transitionEnd = () => {
    if (!isOnCopy) return;
    setAnimate(false);
    setPosition(position === 0 ? count : 1);
  };

  // Fallback in case the browser skips transitionend (e.g. the tab was in the background).
  useEffect(() => {
    if (!isOnCopy) return;
    const timer = window.setTimeout(transitionEnd, TRANSITION_DURATION + 200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position]);

  // Turn the animation back on once the jump to the real slide has been painted.
  useEffect(() => {
    if (animate) return;
    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(() => setAnimate(true)));
    return () => window.cancelAnimationFrame(frame);
  }, [animate]);

  // Each slide stays SLIDE_DURATION ms; a manual change restarts the countdown.
  useEffect(() => {
    const timer = window.setTimeout(() => goTo(position + 1), SLIDE_DURATION);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position]);

  const pointerUp = (event: PointerEvent<HTMLElement>) => {
    if (start.current === null) return;
    distance.current = event.clientX - start.current;
    start.current = null;
    if (Math.abs(distance.current) > 45) move(distance.current < 0 ? 1 : -1);
  };
  const click = (event: MouseEvent<HTMLElement>) => {
    if (Math.abs(distance.current) > 8) { distance.current = 0; return; }
    const bounds = event.currentTarget.getBoundingClientRect();
    move(event.clientX - bounds.left > bounds.width / 2 ? 1 : -1);
  };

  return (
    <section className="hero-slider" aria-roledescription="carousel" aria-label="Sastrust slider">
      <div
        className="hero-slider__track"
        style={{
          transform: `translateX(-${position * 100}%)`,
          transition: animate ? undefined : "none",
        }}
        onTransitionEnd={(event) => { if (event.target === event.currentTarget) transitionEnd(); }}
      >
        {[count - 1, ...images.map((_, index) => index), 0].map((index, slot) => {
          const isCopy = slot === 0 || slot === count + 1;
          const image = images[index];
          const slide = slides[index];
          const TitleTag = index === 0 && !isCopy ? "h1" : isCopy ? "div" : "h2";
          return (
            <article className={`hero-slide hero-slide--full-image hero-slide--s${index + 1}`} key={`${slot}-${image.folder}`} aria-hidden={isCopy || index !== activeIndex}
              onClick={click} onPointerDown={(event) => { start.current = event.clientX; distance.current = 0; }}
              onPointerUp={pointerUp} onPointerLeave={pointerUp}>
              <SlidePicture folder={image.folder} alt={isCopy ? "" : image.alt} first={slot === 1} />
              {/* Slider copy is English on both locales; lang="en" keeps the lowercase rule from turning I into Turkish ı. */}
              {slide && (
                <div lang="en" className={`hero-slide__copy hero-slide__copy--new-${index + 1}${COPY_STYLE[index] ?? ""}`}>
                  <TitleTag className="hero-slide__title">
                    {index === 0
                      ? slide.titleLines.map((line) => <span key={line}>{line}</span>)
                      : slide.eyebrow || slide.titleLines.map((line) => <span key={line}>{line}</span>)}
                  </TitleTag>
                  <span className="hero-slide__rule" aria-hidden="true" />
                  {slide.bodyParagraphs?.length ? (
                    // Paragraph copy (slides 1 and 2, 2026-12-27): each paragraph wraps by itself at every size.
                    <div className="hero-slide__body hero-slide__body--paras">
                      {slide.bodyParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  ) : (
                    <p className="hero-slide__body">{slide.bodyLines.map((line) => <span key={line}>{line}</span>)}</p>
                  )}
                </div>
              )}
              {slide?.tagline?.length ? (
                <div className={`hero-slide__brand hero-slide__brand--${index + 1}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small inline SVG logo */}
                  <img src={COPY_STYLE[index]?.includes("light") ? "/brand/sastrust-badge-blank-white.svg" : "/brand/sastrust-badge-blank.svg"} alt="Sastrust" width={253} height={123} draggable={false} />
                  <p>{slide.tagline.map((line) => <span key={line}>{line}</span>)}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
      <div className={`hero-slider__dots${COPY_STYLE[activeIndex]?.includes("light") ? " hero-slider__dots--light" : ""}`} aria-label={`${images.length} slides`}>
        {images.map((image, index) => <button key={image.folder} type="button" aria-label={`${index + 1}. slide`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => goTo(index + 1)} />)}
      </div>
    </section>
  );
}
