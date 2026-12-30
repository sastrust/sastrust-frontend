// File: src/SEO/jsonLd.ts
import { describeEntry, formatProduct, getLabels, type CatalogEntry, type Product } from "../lib/catalog";
import { DEFAULT_LOCALE, type Locale } from "../lib/i18n";
import { getSiteUrl } from "./metadata";

const BRAND_NAME = "Sastrust";
const SITE_URL = getSiteUrl();

const toLocalePath = (locale: Locale, routePath: string) => {
  if (locale === DEFAULT_LOCALE) {
    return routePath;
  }

  return routePath === "/" ? `/${locale}` : `/${locale}${routePath}`;
};

const absoluteUrl = (routePath: string) => new URL(routePath, SITE_URL).toString();

export const buildOrganizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND_NAME,
  url: SITE_URL,
  logo: absoluteUrl("/brand/sastrust-logo-512.png"),
});

export const buildWebSiteJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: BRAND_NAME,
  url: absoluteUrl(toLocalePath(locale, "/")),
  inLanguage: locale,
});

export const buildBreadcrumbJsonLd = ({ locale, entry }: { locale: Locale; entry: CatalogEntry }) => {
  const labels = getLabels(locale);
  const { category, product } = entry;
  const crumbs = [
    { name: labels.home, path: "/" },
    { name: labels.products, path: "/products" },
    { name: category.name, path: `/products/${category.slug}` },
    ...(product ? [{ name: product.name, path: `/products/${product.slug}` }] : []),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(toLocalePath(locale, path)),
    })),
  };
};

export const buildProductJsonLd = ({
  locale,
  entry,
  product,
}: {
  locale: Locale;
  entry: CatalogEntry;
  product: Product;
}) => {
  const labels = getLabels(locale);
  const values = formatProduct(product, locale);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Sastrust ${product.name}`,
    description: describeEntry(entry, locale),
    sku: product.name,
    category: `${entry.group.name} > ${entry.category.name}`,
    brand: { "@type": "Brand", name: BRAND_NAME },
    url: absoluteUrl(toLocalePath(locale, `/products/${product.slug}`)),
    additionalProperty: (["material", "width", "handle", "color", "weight", "coating"] as const)
      .filter((key) => values[key])
      .map((key) => ({ "@type": "PropertyValue", name: labels[key], value: values[key] })),
  };
};
