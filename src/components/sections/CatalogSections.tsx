// Products pages, after Ömer's mock-ups (2026-12-30): category overview, category (product boxes)
// and product detail. Data: content/catalog.json via src/lib/catalog.ts. Drawings and fabrics:
// public/components/catalog/. Styles: catalog.css.
import Image from "next/image";
import Link from "next/link";
import { House } from "lucide-react";
import type { Locale } from "../../lib/i18n";
import {
  formatProduct,
  getLabels,
  groups,
  productFeatures,
  useNames,
  type CatalogEntry,
  type Category,
  type Product,
  type UseKey,
} from "../../lib/catalog";
import { navHref } from "../../lib/navigation";
import "./catalog.css";

const ASSETS = "/components/catalog";

// Pixel sizes of the drawings. All seven share one source scale, so sizing them by the same factor
// keeps their proportions to each other and their line weight equal.
const USE_SIZES: Record<UseKey, [number, number]> = {
  "classic-collar": [1189, 639],
  "casual-collar": [1077, 588],
  cuff: [724, 565],
  placket: [740, 660],
  waistband: [1127, 570],
  cap: [873, 677],
  "polo-collar": [825, 485],
};

function UseDrawing({ use, alt = "" }: { use: UseKey; alt?: string }) {
  const [width, height] = USE_SIZES[use];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small line drawing, already WebP
    <img
      className="catalog-use"
      src={`${ASSETS}/uses/${use}.webp`}
      alt={alt}
      width={width}
      height={height}
      style={{ width: `calc(${width} * var(--use-scale))` }}
    />
  );
}

function Flag({ color }: { color: string }) {
  return (
    <svg className="catalog-flag" viewBox="0 0 250 144" aria-hidden="true">
      <path fill={color} d="M0 0h250v144L125 120 0 144z" />
    </svg>
  );
}

function Breadcrumb({ locale, entry }: { locale: Locale; entry?: CatalogEntry }) {
  const labels = getLabels(locale);
  const base = navHref(locale, "products");
  const crumbs: { label: string; href?: string; lang?: string }[] = [
    { label: labels.products, href: entry ? base : undefined },
  ];
  if (entry) {
    crumbs.push({ label: entry.group.name, href: `${base}#${entry.group.slug}`, lang: "en" });
    crumbs.push({
      label: entry.category.name,
      href: entry.product ? `${base}/${entry.category.slug}` : undefined,
      lang: "en",
    });
    if (entry.product) crumbs.push({ label: entry.product.name });
  }
  return (
    <nav className="catalog-crumbs" aria-label={labels.breadcrumb}>
      <ol>
        <li>
          <Link href={navHref(locale, "home")} aria-label={labels.home}>
            <House size={17} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </li>
        {crumbs.map(({ label, href, lang }) => (
          <li key={label} lang={lang}>
            {href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CategoryMenu({ locale, current }: { locale: Locale; current?: string }) {
  const base = navHref(locale, "products");
  return (
    <nav className={`catalog-menu${current ? "" : " catalog-menu--index"}`} aria-label={getLabels(locale).menu} lang="en">
      <ul>
        {groups.map((group) => (
          <li key={group.slug}>
            <span className="catalog-menu__group">{group.name}</span>
            <ul>
              {group.categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`${base}/${category.slug}`}
                    aria-current={category.slug === current ? "page" : undefined}
                  >
                    {category.name}
                    {category.weightRange ? <small>{category.weightRange}</small> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CatalogIndex({ locale }: { locale: Locale }) {
  const base = navHref(locale, "products");
  return (
    <section className="catalog">
      <div className="catalog__inner">
        <Breadcrumb locale={locale} />
        <div className="catalog__layout">
          <CategoryMenu locale={locale} />
          <div>
            <h1 className="catalog-sr">{getLabels(locale).products}</h1>
            {groups.map((group) => (
              <div className="catalog-group" id={group.slug} key={group.slug}>
                <h2 className="catalog-group__title" lang="en">{group.name}</h2>
                <ul className="catalog-cards">
                  {group.categories.map((category) => (
                    <li key={category.slug}>
                      <Link className="catalog-card" href={`${base}/${category.slug}`}>
                        <Flag color={category.color} />
                        <h3 lang="en">{category.name}</h3>
                        {group.categories.some((item) => item.weightRange) ? <p>{category.weightRange}</p> : null}
                        <span className="catalog-card__fabric">
                          <Image
                            src={`${ASSETS}/fabrics/${category.photo}.webp`}
                            alt=""
                            fill
                            sizes="(max-width: 599px) 100vw, (max-width: 1199px) 45vw, 250px"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// The box shows the main drawing and, next to it, the cuff (or the next use when there is no cuff).
const boxUses = ({ uses }: Product): UseKey[] => {
  const [main, ...others] = uses;
  const second = others.includes("cuff") ? "cuff" : others[0];
  return second ? [main, second] : [main];
};

export function CatalogCategory({ locale, entry }: { locale: Locale; entry: CatalogEntry }) {
  const { category }: { category: Category } = entry;
  const base = navHref(locale, "products");
  return (
    <section className="catalog">
      <div className="catalog__inner">
        <Breadcrumb locale={locale} entry={entry} />
        <div className="catalog__layout">
          <CategoryMenu locale={locale} current={category.slug} />
          <div>
            <header className="catalog-head">
              <h1 lang="en">{category.name}</h1>
              {category.weightRange ? <p>{category.weightRange}</p> : null}
            </header>
            <ul className="catalog-boxes">
              {category.products.map((product) => (
                <li key={product.slug}>
                  <Link className="catalog-box" href={`${base}/${product.slug}`}>
                    <h2>{product.name}</h2>
                    <Flag color={category.color} />
                    <span className="catalog-box__uses">
                      {boxUses(product).map((use) => <UseDrawing key={use} use={use} alt={useNames[use]} />)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Specs({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="catalog-specs">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || "–"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CatalogProduct({ locale, entry, product }: { locale: Locale; entry: CatalogEntry; product: Product }) {
  const labels = getLabels(locale);
  const values = formatProduct(product, locale);
  const [mainUse, ...otherUses] = product.uses;
  return (
    <section className="catalog">
      <div className="catalog__inner">
        <Breadcrumb locale={locale} entry={entry} />
        <div className="catalog-detail">
          <div className="catalog-detail__left">
            <h1>{product.name}</h1>
            <figure className="catalog-main-use" lang="en">
              <UseDrawing use={mainUse} />
              <figcaption>{useNames[mainUse]}</figcaption>
            </figure>
            {otherUses.length ? (
              <ul className="catalog-other-uses" lang="en">
                {otherUses.map((use) => (
                  <li key={use}>
                    <UseDrawing use={use} />
                    <span>{useNames[use]}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="catalog-detail__right">
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG badge */}
            <img className="catalog-badge" src="/brand/sastrust-badge.svg" alt="Sastrust" width={253} height={145} />
            <div className="catalog-panel">
              <Specs items={[[labels.material, values.material], [labels.width, values.width], [labels.handle, values.handle]]} />
            </div>
            <div className="catalog-panel">
              <Specs items={[[labels.color, values.color], [labels.weight, values.weight], [labels.coating, values.coating]]} />
            </div>
            <div className="catalog-panel">
              <h2>{labels.application}</h2>
              <div className="catalog-application">
                <p>{values.process || "–"}</p>
                <Specs items={[[labels.pressure, values.pressure], [labels.temperature, values.temperature], [labels.time, values.time]]} />
              </div>
            </div>
          </div>

          <div className="catalog-features">
            <h2 lang="en">Behind the seen</h2>
            <ul>
              {productFeatures(product, labels).map(([key, label]) => (
                <li key={key}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- 5 KB icon */}
                  <img src={`${ASSETS}/features/${key}.webp`} alt="" height={191} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="catalog-tagline" lang="en">
            {/* phones and portrait tablets: the label stands here instead of at the top right */}
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG badge */}
            <img className="catalog-badge catalog-badge--end" src="/brand/sastrust-badge.svg" alt="" width={253} height={145} />
            <span>Original Sastrust</span>
            <span>Interlining &amp; Top Fuse</span>
          </p>
        </div>
      </div>
    </section>
  );
}
