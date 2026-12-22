// File: src/components/layout/NavMenu.tsx
// Navigation: Home, About Us, Products, Customer Service, Technical Support, Contact (src/lib/navigation.ts)
"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, type NavLabels } from "../../lib/navigation";
import type { SearchItem } from "../../lib/search";
import SearchBar from "./SearchBar";
import LanguageSwitcher from "./LanguageSwitcher";

type ProductSlugMap = {
  trToEn: Record<string, string>;
  enToTr: Record<string, string>;
};

export default function NavMenu({
  locale,
  ariaLabel,
  openLabel,
  closeLabel,
  searchPlaceholder,
  searchButton,
  searchItems,
  searchNoResultsText,
  languageSelectorAriaLabel,
  productSlugMap,
  labels,
}: {
  locale: string;
  ariaLabel: string;
  openLabel: string;
  closeLabel: string;
  searchPlaceholder: string;
  searchButton: string;
  searchItems: SearchItem[];
  searchNoResultsText: string;
  languageSelectorAriaLabel: string;
  productSlugMap: ProductSlugMap;
  labels: NavLabels;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const items = navItems(locale, labels);

  return (
    <div className="nav-shell">
      <nav aria-label={ariaLabel} className="nav nav-desktop">
        <ul className="nav-list">
          {items.map((item) => (
            <li key={item.key}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="menu-toggle"
        aria-label={isOpen ? closeLabel : openLabel}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="menu-toggle-icon" aria-hidden="true">
          {isOpen ? "×" : "☰"}
        </span>
      </button>

      {isOpen ? (
        <nav aria-label={ariaLabel} className="nav-mobile">
          <div className="nav-mobile-tools">
            <SearchBar
              locale={locale}
              placeholder={searchPlaceholder}
              buttonText={searchButton}
              items={searchItems}
              noResultsText={searchNoResultsText}
              onNavigate={() => setIsOpen(false)}
            />
            <LanguageSwitcher
              ariaLabel={languageSelectorAriaLabel}
              productSlugMap={productSlugMap}
            />
          </div>
          <ul className="nav-mobile-list">
            {items.map((item) => (
              <li key={item.key}>
                <Link href={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
