import { Sora } from "next/font/google";

/**
 * Sora, the site's one typeface.
 *
 * It used to be declared in styles/global/_fonts.scss with `format('ttf')`.
 * That is not a format browsers know (`truetype` is), so they skipped every
 * source and visitors without Sora installed got the system sans-serif.
 *
 * This is the variable font: one file of 34 KB for all weights. next/font
 * downloads it at build time, serves it from this site, preloads it and sizes
 * the fallback to match, so the text does not jump when it arrives.
 */
export const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
