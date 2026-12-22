import localFont from "next/font/local";

/**
 * Sora, the site's one typeface.
 *
 * It used to be declared in styles/global/_fonts.scss with `format('ttf')`.
 * That is not a format browsers know (`truetype` is), so they skipped every
 * source and visitors without Sora installed got the system sans-serif.
 *
 * The files are the TTFs from public/fonts/sora, cut down to the Latin range
 * and compressed to woff2: under 20 KB per weight instead of 50. next/font
 * preloads them and sizes the fallback to match, so the text does not jump when
 * they arrive.
 */
export const sora = localFont({
    src: [
        { path: "./fonts/sora-300.woff2", weight: "300", style: "normal" },
        { path: "./fonts/sora-400.woff2", weight: "400", style: "normal" },
        { path: "./fonts/sora-600.woff2", weight: "600", style: "normal" },
        { path: "./fonts/sora-700.woff2", weight: "700", style: "normal" },
    ],
    variable: "--font-sora",
    display: "swap",
    adjustFontFallback: "Arial",
});
