import localFont from "next/font/local";

/**
 * Design tokens for the redesign. The identity is built on the four
 * printing inks (CMYK) that also appear in the Ramdan Flex Printers logo.
 */
export const INK = {
  cyan: "#00AEEF",
  magenta: "#EC008C",
  yellow: "#FFD200",
  key: "#1A1A1A",
  /** Brand red, used for the main call-to-action buttons. */
  red: "#E41F26",
} as const;

export const INK_ORDER = [INK.cyan, INK.magenta, INK.yellow, INK.key] as const;

/**
 * Light, friendly sans used by the redesign (Figtree, variable). The font file
 * is in the repo because next/font/google downloads it on every build, and a
 * bad response from Google made the Hostinger build fail.
 */
export const brandFont = localFont({
  src: "../assets/fonts/figtree-latin.woff2",
  weight: "300 900",
  display: "swap",
});
