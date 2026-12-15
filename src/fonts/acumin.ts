import localFont from "next/font/local";

// Acumin Pro (Adobe). next/font serves these from /_next/static with preload,
// font-display: swap and a size-matched fallback, so text doesn't jump when the font loads.
export const acumin = localFont({
  src: [
    { path: "./Acumin-RPro.otf", weight: "400", style: "normal" },
    { path: "./Acumin-ItPro.otf", weight: "400", style: "italic" },
    { path: "./Acumin-BdPro.otf", weight: "700", style: "normal" },
    { path: "./Acumin-BdItPro.otf", weight: "700", style: "italic" },
  ],
  variable: "--font-acumin",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
