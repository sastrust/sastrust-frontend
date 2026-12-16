// Section: white-collar collection (public/components/beyaz-yaka/, one drawing per screen
// shape). White badge, title and button over the black right side of the artwork.
// Replaces ProductTeaserSection on the home page (2026-12-15). English on both locales.
import Link from "next/link";
import { DEFAULT_LOCALE } from "../../lib/i18n";
import ArtPicture from "./ArtPicture";

export default function CollectionSection({ locale }: { locale: string }) {
  const href = locale === DEFAULT_LOCALE ? "/products" : `/${locale}/products`;

  return (
    <section className="collection-band art-band" lang="en">
      <div className="art-band__stage">
        <ArtPicture folder="beyaz-yaka" alt="" className="collection-band__image" landscapeOnly />
        <div className="collection-band__copy">
          {/* eslint-disable-next-line @next/next/no-img-element -- small SVG badge */}
          <img src="/brand/sastrust-badge-white.svg" alt="Sastrust" width={253} height={145} draggable={false} />
          <h2 className="collection-band__title">Excellence Starts Beneath the Surface</h2>
          <Link className="collection-band__btn" href={href}>
            <span className="collection-band__btn-long">Explore Product Lines</span>
            <span className="collection-band__btn-short">Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
