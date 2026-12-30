import type { Metadata } from "next";
import { CatalogIndex } from "../../../components/sections/CatalogSections";
import { buildPageMetadata, normalizeLocale } from "../../../SEO/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  return buildPageMetadata({ locale, page: "products", routePath: "/products" });
}

export default async function ProductsPage({ params }: Props) {
  return <CatalogIndex locale={normalizeLocale((await params).locale)} />;
}
