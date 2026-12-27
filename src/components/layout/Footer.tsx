// File: src/components/layout/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_LOCALE } from "../../lib/i18n";
import { navItems, type NavLabels } from "../../lib/navigation";

export default function Footer({
  locale,
  nav,
  footer,
}: {
  locale: string;
  nav: NavLabels;
  footer: {
    brandTitle: string;
    pagesTitle: string;
    contactTitle: string;
    email: string;
    phone: string;
  };
}) {
  const base = locale === DEFAULT_LOCALE ? "" : `/${locale}`;

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            {/* Badge with "BEHIND THE SEEN" under it, as in Ömer's mock (2026-12-27) */}
            <Link href={base || "/"} className="footer-brand-link">
              <Image
                src="/brand/sastrust-badge-tagline.svg"
                alt={footer.brandTitle}
                width={253}
                height={183}
                className="footer-brand-logo"
              />
            </Link>
          </div>
          <div>
            <div className="footer-title">{footer.pagesTitle}</div>
            <ul className="footer-list">
              {navItems(locale, nav).map((item) => (
                <li key={item.key}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-title">{footer.contactTitle}</div>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${footer.email}`}>{footer.email}</a>
              </li>
              {/* placeholder until the real number arrives (Ömer 2026-12-27) */}
              {footer.phone ? <li className="footer-phone">{footer.phone}</li> : null}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
