import type { Metadata } from "next";
import { CatalogIndex } from "../../../components/sections/CatalogSections";
import { buildPageMetadata } from "../../../SEO/metadata";

export const metadata: Metadata = buildPageMetadata({
  locale: "tr",
  page: "products",
  routePath: "/products",
});

export default function ProductsPage() {
  return <CatalogIndex locale="tr" />;
}
