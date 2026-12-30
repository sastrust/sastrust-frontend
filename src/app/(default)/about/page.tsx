// File: src/app/(default)/about/page.tsx
import type { Metadata } from "next";
import AboutSections from "../../../components/sections/AboutSections";
import { getContent } from "../../../lib/content";
import { buildPageMetadata } from "../../../SEO/metadata";

export const metadata: Metadata = buildPageMetadata({
  locale: "tr",
  page: "about",
  routePath: "/about",
});

export default async function AboutPage() {
  const content = await getContent("tr");

  return <AboutSections locale="tr" {...content.components.about} />;
}
