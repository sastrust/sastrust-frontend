// Section: "Built to Perform. Designed to Last." over the chain-and-pincers artwork
// (public/components/kelpeten/, one drawing per screen shape). Replaces StatementSection
// on the home page (2026-12-15). The line is English on both locales, like the slider.
import ArtPicture from "./ArtPicture";

export default function BuiltSection() {
  return (
    <section className="built-band" lang="en">
      <ArtPicture folder="kelpeten" alt="" className="built-band__image" />
      <h2 className="built-band__title">
        <span>Built to Perform.</span> <span>Designed to Last.</span>
      </h2>
    </section>
  );
}
