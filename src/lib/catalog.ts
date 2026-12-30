// Product catalogue: Top Fuse / Interlining > category > product.
// All data and labels are in content/catalog.json; product values are kept as written in Ömer's
// Excel matrix (PRODUCTS DETAY.xlsx, 2026-12-30) and translated here for display.
// An empty string means "not given" and shows as a dash.
import catalog from "../../content/catalog.json";
import type { Locale } from "./i18n";

export type UseKey = keyof typeof catalog.uses;
export type FeatureKey = keyof typeof catalog.labels.tr.features;
export type CatalogLabels = typeof catalog.labels.tr;

export type Product = {
  slug: string;
  name: string;
  /** Usage drawings in Excel column order; the first one is the large drawing */
  uses: UseKey[];
  material: string;
  width: string;
  handle: string;
  colors: string[];
  weight: string;
  coating: string;
  process: string;
  pressure: string;
  temperature: string;
  time: string;
};
export type Category = { slug: string; name: string; weightRange: string; color: string; photo: string; products: Product[] };
export type Group = { slug: string; name: string; categories: Category[] };

export const groups = catalog.groups as Group[];
export const useNames: Record<UseKey, string> = catalog.uses;
export const getLabels = (locale: Locale): CatalogLabels => catalog.labels[locale];

export type CatalogEntry = { group: Group; category: Category; product?: Product };

/** Category and product slugs share /products/[slug] and are the same in both languages. */
export const catalogEntries: CatalogEntry[] = groups.flatMap((group) =>
  group.categories.flatMap((category) => [
    { group, category },
    ...category.products.map((product) => ({ group, category, product })),
  ])
);

export const entrySlug = ({ category, product }: CatalogEntry) => (product ?? category).slug;
export const findEntry = (slug: string) => catalogEntries.find((entry) => entrySlug(entry) === slug);

const terms: Record<string, Record<Locale, string>> = catalog.terms;
const term = (value: string, locale: Locale) => terms[value]?.[locale] ?? value;

/** Product values in the page's language and notation */
export const formatProduct = (product: Product, locale: Locale) => {
  const tr = locale === "tr";
  return {
    material: term(product.material, locale),
    width: product.width.replace("CM", "cm"),
    handle: term(product.handle, locale),
    // no-break spaces: a line only breaks after a "|"
    color: product.colors.map((color) => term(color, locale).replace(" ", "\u00a0")).join("\u00a0| "),
    weight: product.weight
      .replace(/\s*gr\/m2\s*/, tr ? " gr/m² " : " g/m² ")
      .replace("+/-%5", tr ? "+/- %5" : "+/- 5%"),
    coating: term(product.coating, locale),
    process: term(product.process, locale),
    pressure: tr ? product.pressure : product.pressure.replace(",", "."),
    temperature: product.temperature.replace(/ C$/, " °C"),
    time: tr ? product.time.replace("sec.", "sn.") : product.time,
  };
};

/** The adhesion icon would be untrue on a product without adhesive. */
export const productFeatures = (product: Product, labels: CatalogLabels) =>
  (Object.entries(labels.features) as [FeatureKey, string][]).filter(
    ([key]) => key !== "adhesion" || product.coating !== "NON-COATED"
  );

export const describeEntry = ({ group, category, product }: CatalogEntry, locale: Locale) => {
  if (!product) return [`${group.name} ${category.name}`, category.weightRange].filter(Boolean).join(", ");
  const values = formatProduct(product, locale);
  return [`${group.name} ${category.name}`, values.material, values.weight, values.handle].filter(Boolean).join(", ");
};
