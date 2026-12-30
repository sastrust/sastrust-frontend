// File: src/app/[locale]/about/page.tsx
import type { Metadata } from "next";
import AboutSections from "../../../components/sections/AboutSections";
import { getContent } from "../../../lib/content";
import { buildPageMetadata, normalizeLocale } from "../../../SEO/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const normalized = normalizeLocale(locale);

  return buildPageMetadata({
    locale: normalized,
    page: "about",
    routePath: "/about",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = await getContent(locale);

  return <AboutSections locale={normalizeLocale(locale)} {...content.components.about} />;
}
