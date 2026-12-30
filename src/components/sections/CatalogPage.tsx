// /products/[slug] in both languages: the slug is a category or a product.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { describeEntry, findEntry } from "../../lib/catalog";
import type { Locale } from "../../lib/i18n";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "../../SEO/jsonLd";
import { buildCatalogMetadata, buildPageMetadata } from "../../SEO/metadata";
import { CatalogCategory, CatalogProduct } from "./CatalogSections";

export const catalogMetadata = (locale: Locale, slug: string): Metadata => {
  const entry = findEntry(slug);
  if (!entry) return buildPageMetadata({ locale, page: "products", routePath: "/products" });
  const { group, category, product } = entry;
  return buildCatalogMetadata({
    locale,
    slug,
    title: product ? product.name : `${category.name} ${group.name}`,
    description: describeEntry(entry, locale),
  });
};

export default function CatalogPage({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = findEntry(slug);
  if (!entry) notFound();

  const jsonLd: object[] = [buildBreadcrumbJsonLd({ locale, entry })];
  if (entry.product) jsonLd.push(buildProductJsonLd({ locale, entry, product: entry.product }));

  return (
    <>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      {entry.product ? (
        <CatalogProduct locale={locale} entry={entry} product={entry.product} />
      ) : (
        <CatalogCategory locale={locale} entry={entry} />
      )}
    </>
  );
}
