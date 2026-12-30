import type { Metadata } from "next";
import CatalogPage, { catalogMetadata } from "../../../../components/sections/CatalogPage";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return catalogMetadata("tr", (await params).slug);
}

export default async function ProductPage({ params }: Props) {
  return <CatalogPage locale="tr" slug={(await params).slug} />;
}
