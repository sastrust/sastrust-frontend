// One designer drawing per screen shape (see public/components/<folder>/): masaustu,
// tablet-yatay, tablet-dikey, ek-olcu, mobil-buyuk, mobil-kucuk. <picture> picks the
// one that matches the screen, with the same breakpoints as the hero slider.
import { getImageProps } from "next/image";

const VARIANTS = [
  { file: "mobil-kucuk", width: 750, height: 1000, media: "(orientation: portrait) and (max-width: 400px)" },
  { file: "mobil-buyuk", width: 860, height: 1040, media: "(orientation: portrait) and (max-width: 767px)" },
  { file: "tablet-dikey", width: 1120, height: 1536, media: "(orientation: portrait)" },
  { file: "ek-olcu", width: 1440, height: 960, media: "(max-aspect-ratio: 13/10)" },
  { file: "tablet-yatay", width: 2048, height: 1280, media: "(max-aspect-ratio: 3/2)" },
] as const;
const DESKTOP = { file: "masaustu", width: 2560, height: 1280 } as const;

// landscapeOnly: skip the portrait drawings, so portrait screens get the landscape one
// (ek-olcu) at its natural proportions.
export default function ArtPicture({
  folder,
  alt,
  className,
  landscapeOnly = false,
}: {
  folder: string;
  alt: string;
  className?: string;
  landscapeOnly?: boolean;
}) {
  const common = { alt, sizes: "100vw", quality: 85 };
  const src = (file: string) => `/components/${folder}/${file}.webp`;
  const { props: img } = getImageProps({ ...common, src: src(DESKTOP.file), width: DESKTOP.width, height: DESKTOP.height });

  return (
    <picture>
      {VARIANTS.filter((v) => !landscapeOnly || !v.media.includes("portrait")).map((v) => (
        <source
          key={v.file}
          media={v.media}
          width={v.width}
          height={v.height}
          srcSet={getImageProps({ ...common, src: src(v.file), width: v.width, height: v.height }).props.srcSet}
        />
      ))}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...img} className={className} loading="lazy" decoding="async" />
    </picture>
  );
}
