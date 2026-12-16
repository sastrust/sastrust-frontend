// Section: TRUST (black band under the values columns). The words and the seal are
// part of the artwork (public/components/trust/), one drawing per screen shape.
import ArtPicture from "./ArtPicture";

const WORDS = ["Excellence", "Experience", "Precision", "Standards", "Services", "Integrity", "Commitment", "Authenticity", "Consistency", "Performance"];
const ALT = `TRUST: ${WORDS.join(", ")}. TRUST US. Sastrust, behind the seen, interlining & top fuse.`;

export default function TrustSection() {
  return (
    <section className="trust-band art-band" aria-label="Trust">
      <div className="art-band__stage">
        <ArtPicture folder="trust" alt={ALT} className="trust-band__image" />
      </div>
    </section>
  );
}
