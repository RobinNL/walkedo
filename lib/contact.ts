import type { Locale } from "@/i18n/routing";

/**
 * The contact details that the footer shows and the LocalBusiness data repeats.
 * Keep them the same as in the Google Business Profile: Google compares the two.
 */

/** International form, for `tel:` links and structured data. */
export const PHONE = "+31617810776";

export const PHONE_DISPLAY: Record<Locale, string> = {
    nl: "06 17810776",
    en: "+31 6 17810776",
};

/** wa.me wants the number without the plus sign. */
export const WHATSAPP_URL = `https://wa.me/${PHONE.slice(1)}`;

/** Monday to Friday. The `openingHoursValue` text in messages/ repeats this. */
export const OPENING_HOURS = {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:30",
    closes: "17:30",
} as const;

/** The Google listing itself, by its id, so it opens whatever the map shows. */
export const MAPS_URL = "https://www.google.com/maps?cid=17193214416772977186";
