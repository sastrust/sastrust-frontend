import { Archivo } from "next/font/google";

// Stand-in for Acumin Pro Wide (not available to us; Adobe-only). Archivo is an open-licence
// (SIL OFL) grotesque with a width axis; at font-stretch 125% it is the closest free match.
// next/font downloads it at build time and serves it from our own domain.
export const wide = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-wide",
  display: "swap",
});
