// Sections of the About page, in the order of Ömer's Keynote deck (2026-12-30):
// hero, values, two story rows, then two picture + title bands.
// Text lives in content/{tr,en}.json under components.about; pictures in
// public/components/about/.
// Headings are English on both locales, like the home page slider.
import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "../../lib/content";
import { navHref } from "../../lib/navigation";

// Ömer's icons (2026-12-31), traced to SVG from his PNGs. The sizes make the three shapes look equally
// large, with the same 1.5px line weight. Same order as values.items in the content files.
const VALUE_ICONS = [
  { file: "experience-hands", width: 74, height: 60 },
  { file: "partnership-handshake", width: 90, height: 52 },
  { file: "affordability-growth", width: 57, height: 58 },
];
const STORY_IMAGES = ["story-experience", "story-knowledge"];

function Picture({ name, sizes }: { name: string; sizes: string }) {
  return (
    <div className="about-picture">
      <Image src={`/components/about/${name}.webp`} alt="" fill sizes={sizes} quality={85} />
    </div>
  );
}

function Brand({ tagline }: { tagline?: string[] }) {
  return (
    <div className="about-brand">
      {/* eslint-disable-next-line @next/next/no-img-element -- small SVG badge */}
      <img src="/brand/sastrust-badge-blank.svg" alt="Sastrust" width={253} height={123} />
      {tagline?.length ? <p lang="en">{tagline.map((line) => <span key={line}>{line}</span>)}</p> : null}
    </div>
  );
}

type AboutSectionsProps = SiteContent["components"]["about"] & { locale: string };

export default function AboutSections({ locale, hero, values, stories, partnership, unseen }: AboutSectionsProps) {
  return (
    <>
      <section className="hero-slider about-hero">
        <div className="hero-slide about-hero__slide">
          {/* one landscape picture for every screen; on portrait it is cropped, so it renders wider than the screen */}
          <Image className="about-hero__image" src="/components/about/hero.webp" alt="" fill priority quality={85} sizes="(orientation: portrait) 240vw, 100vw" />
          {/* title, rule and paragraph: the home slider's text standard (white variant) */}
          <div className="hero-slide__copy hero-slide__copy--light about-hero__copy" lang="en">
            <h1 className="hero-slide__title">{hero.title}</h1>
            <span className="hero-slide__rule" aria-hidden="true" />
            <div className="hero-slide__body hero-slide__body--paras"><p>{hero.body}</p></div>
          </div>
          <div className="hero-slide__brand about-hero__brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG badge */}
            <img src="/brand/sastrust-badge-blank-white.svg" alt="Sastrust" width={253} height={123} />
            <p lang="en">{hero.tagline.map((line) => <span key={line}>{line}</span>)}</p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <h2 className="about-values__title" lang="en">{values.title}</h2>
          <ul className="about-values__grid">
            {values.items.map((item, index) => {
              const icon = VALUE_ICONS[index % VALUE_ICONS.length];
              return (
                <li key={item.title}>
                  <span className="about-values__icon">
                    {/* eslint-disable-next-line @next/next/no-img-element -- 5-7 KB SVG */}
                    <img src={`/components/about/values/${icon.file}.svg`} alt="" width={icon.width} height={icon.height} />
                  </span>
                  <h3 lang="en">{item.title}</h3>
                  <p lang="en">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="about-stories">
        <div className="container">
          {stories.map((story, index) => (
            <article className="about-story" key={story.title}>
              <Picture name={STORY_IMAGES[index % STORY_IMAGES.length]} sizes="(max-width: 767px) 100vw, 560px" />
              <div className="about-story__copy" lang="en">
                <h2>{story.title}</h2>
                {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Text on the left, rope centred at 75% of the width, one ground colour */}
      <section className="about-band about-band--partnership">
        <div className="about-band__figure">
          <Picture name="partnership-rope" sizes="(orientation: portrait) 100vw, 40vw" />
        </div>
        <div className="about-band__copy">
          <h2 className="about-band__title" lang="en">{partnership.title}</h2>
          <div className="about-band__body" lang="en">
            {partnership.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <Brand />
      </section>

      {/* Picture on the left, title, text and buttons beside it, logo at the bottom right */}
      <section className="about-band about-band--unseen">
        {/* square file, cropped at the sides by the slot, so it renders wider than the slot */}
        <Picture name="unseen-shirt" sizes="(orientation: portrait) 105vw, 50vw" />
        <div className="about-band__copy">
          <h2 className="about-band__title" lang="en">{unseen.title}</h2>
          <div className="about-band__body" lang="en"><p>{unseen.body}</p></div>
          <div className="about-band__actions" lang="en">
            <Link className="about-band__btn" href={navHref(locale, "products")}>{unseen.productsLabel}</Link>
            <Link className="about-band__btn about-band__btn--outline" href={navHref(locale, "contact")}>{unseen.contactLabel}</Link>
          </div>
        </div>
        <Brand tagline={unseen.tagline} />
      </section>
    </>
  );
}
