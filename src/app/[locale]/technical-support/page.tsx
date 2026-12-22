// File: src/app/[locale]/technical-support/page.tsx (placeholder until the page is designed)
import ComingSoonSection, { comingSoonMetadata } from "../../../components/sections/ComingSoonSection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return comingSoonMetadata(locale, "technicalSupport");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <ComingSoonSection locale={locale} page="technicalSupport" />;
}
