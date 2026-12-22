// File: src/app/[locale]/customer-service/page.tsx (placeholder until the page is designed)
import ComingSoonSection, { comingSoonMetadata } from "../../../components/sections/ComingSoonSection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return comingSoonMetadata(locale, "customerService");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <ComingSoonSection locale={locale} page="customerService" />;
}
