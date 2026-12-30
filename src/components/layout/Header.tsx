// File: src/components/layout/Header.tsx
import Image from "next/image";
import Link from "next/link";
import NavMenu from "./NavMenu";
import SearchBar from "./SearchBar";
import LanguageSwitcher from "./LanguageSwitcher";
import { DEFAULT_LOCALE, type Locale } from "../../lib/i18n";
import { catalogEntries, describeEntry, entrySlug } from "../../lib/catalog";
import type { SearchItem } from "../../lib/search";

export default function Header({
  locale,
  nav,
}: {
  locale: Locale;
  nav: {
    home: string;
    about: string;
    products: string;
    customerService: string;
    technicalSupport: string;
    contact: string;
    searchPlaceholder: string;
    searchButton: string;
    primaryNavAriaLabel: string;
    languageSelectorAriaLabel: string;
    mobileMenuOpenLabel: string;
    mobileMenuCloseLabel: string;
  };
}) {
  const base = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  const pageItems: SearchItem[] = [
    {
      id: "page-home",
      label: nav.home,
      href: base || "/",
      keywords: locale === "tr" ? "anasayfa" : "home",
    },
    {
      id: "page-about",
      label: nav.about,
      href: base ? `${base}/about` : "/about",
      keywords: locale === "tr" ? "hakkımızda marka hikaye" : "about brand story",
    },
    {
      id: "page-products",
      label: nav.products,
      href: base ? `${base}/products` : "/products",
      keywords: locale === "tr" ? "ürünler tela katalog" : "products interlining catalog",
    },
    {
      id: "page-customer-service",
      label: nav.customerService,
      href: base ? `${base}/customer-service` : "/customer-service",
      keywords: locale === "tr" ? "müşteri hizmetleri destek" : "customer service support",
    },
    {
      id: "page-technical-support",
      label: nav.technicalSupport,
      href: base ? `${base}/technical-support` : "/technical-support",
      keywords: locale === "tr" ? "teknik destek danışmanlık" : "technical support guidance",
    },
    {
      id: "page-contact",
      label: nav.contact,
      href: base ? `${base}/contact` : "/contact",
      keywords: locale === "tr" ? "iletişim form eposta" : "contact form email",
    },
  ];

  const productItems: SearchItem[] = catalogEntries.map((entry) => ({
    id: `product-${entrySlug(entry)}`,
    label: entry.product?.name ?? entry.category.name,
    description: describeEntry(entry, locale),
    href: `${base}/products/${entrySlug(entry)}`,
    keywords: locale === "tr" ? "gömlek yaka manşet tela" : "shirt collar cuff interlining",
  }));

  const searchItems = [...pageItems, ...productItems];
  const searchNoResultsText =
    locale === "tr" ? "Sonuç bulunamadı" : "No results found";

  return (
    <header className="site-header">
      <div className="header-tagline">BEHIND THE SEEN</div>

      <div className="header-logo-band">
        <Link href={base || "/"} className="brand-mark" aria-label="Sastrust">
          <Image
            src="/brand/sastrust-wordmark.svg"
            alt="Sastrust"
            width={254}
            height={53}
            priority
            className="brand-logo-image"
          />
        </Link>
      </div>

      <div className="header-nav-band">
        <div className="container header-nav-row">
          <span className="header-nav-balance" aria-hidden="true" />
          <NavMenu
            locale={locale}
            ariaLabel={nav.primaryNavAriaLabel}
            openLabel={nav.mobileMenuOpenLabel}
            closeLabel={nav.mobileMenuCloseLabel}
            searchPlaceholder={nav.searchPlaceholder}
            searchButton={nav.searchButton}
            searchItems={searchItems}
            searchNoResultsText={searchNoResultsText}
            languageSelectorAriaLabel={nav.languageSelectorAriaLabel}
            labels={nav}
          />
          <div className="header-actions header-actions-desktop">
            <SearchBar
              locale={locale}
              placeholder={nav.searchPlaceholder}
              buttonText={nav.searchButton}
              items={searchItems}
              noResultsText={searchNoResultsText}
              variant="icon"
            />
            <LanguageSwitcher ariaLabel={nav.languageSelectorAriaLabel} />
          </div>
        </div>
      </div>
    </header>
  );
}
