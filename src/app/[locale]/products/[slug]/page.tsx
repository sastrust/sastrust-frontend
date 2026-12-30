import type { Metadata } from "next";
import CatalogPage, { catalogMetadata } from "../../../../components/sections/CatalogPage";
import { normalizeLocale } from "../../../../SEO/metadata";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  return catalogMetadata(normalizeLocale(locale), slug);
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  return <CatalogPage locale={normalizeLocale(locale)} slug={slug} />;
}
