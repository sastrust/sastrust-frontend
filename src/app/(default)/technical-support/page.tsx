// File: src/app/(default)/technical-support/page.tsx (placeholder until the page is designed)
import ComingSoonSection, { comingSoonMetadata } from "../../../components/sections/ComingSoonSection";

export const generateMetadata = () => comingSoonMetadata("tr", "technicalSupport");

export default function Page() {
  return <ComingSoonSection locale="tr" page="technicalSupport" />;
}
