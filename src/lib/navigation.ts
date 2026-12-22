// File: src/lib/navigation.ts
// The site menu (header, mobile menu, footer): one list, in this order (Ömer, 2026-12-22).
import { DEFAULT_LOCALE } from "./i18n";

export const NAV_KEYS = ["home", "about", "products", "customerService", "technicalSupport", "contact"] as const;
export type NavKey = (typeof NAV_KEYS)[number];
export type NavLabels = Record<NavKey, string>;

const NAV_PATHS: Record<NavKey, string> = {
  home: "/",
  about: "/about",
  products: "/products",
  customerService: "/customer-service",
  technicalSupport: "/technical-support",
  contact: "/contact",
};

export const navHref = (locale: string, key: NavKey) => {
  const base = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  const path = NAV_PATHS[key];
  return path === "/" ? base || "/" : `${base}${path}`;
};

export const navItems = (locale: string, labels: NavLabels) =>
  NAV_KEYS.map((key) => ({ key, label: labels[key], href: navHref(locale, key) }));
