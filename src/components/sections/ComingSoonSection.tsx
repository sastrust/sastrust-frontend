// Section: placeholder for menu pages that are not designed yet (Customer Service, Technical
// Support; Ömer 2026-12-22: "sayfaları daha sonra tasarlarız"). Replace the page with the real
// design when it is ready.
import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "../../lib/content";
import { navHref, type NavKey } from "../../lib/navigation";
import { normalizeLocale } from "../../SEO/metadata";

export async function comingSoonMetadata(locale: string, page: NavKey): Promise<Metadata> {
  const content = await getContent(normalizeLocale(locale));
  return {
    title: `${content.navigation[page]} | Sastrust`,
    // kept out of search results until the real page exists
    robots: { index: false, follow: true },
  };
}

export default async function ComingSoonSection({ locale, page }: { locale: string; page: NavKey }) {
  const normalized = normalizeLocale(locale);
  const content = await getContent(normalized);
  const copy = content.components.comingSoon;

  return (
    <section className="coming-soon">
      <div className="container coming-soon__inner">
        <p className="coming-soon__eyebrow">{copy.eyebrow}</p>
        <h1 className="coming-soon__title">{content.navigation[page]}</h1>
        <p className="coming-soon__body">{copy.body}</p>
        <Link className="coming-soon__cta" href={navHref(normalized, "contact")}>
          {copy.cta}
        </Link>
      </div>
    </section>
  );
}
