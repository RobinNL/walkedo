import type { Locale } from "@/i18n/routing";

const LOCALE_TAG: Record<Locale, string> = {
    nl: "nl-NL",
    en: "en-GB",
};

/**
 * `date` is an ISO yyyy-mm-dd string. `short` gives a numeric date, otherwise
 * the month is spelled out in the active locale.
 */
export const RenderDate = ({ date, short, locale }: {
    date: string;
    short: boolean;
    locale: Locale;
}) => {
    const [year, month, day] = date.split('-').map(Number);
    const value = new Date(Date.UTC(year, month - 1, day));

    return new Intl.DateTimeFormat(LOCALE_TAG[locale], {
        day: 'numeric',
        month: short ? 'numeric' : 'long',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(value);
}

/** An ISO yyyy-mm-dd date with its weekday and without the year: "maandag 29 maart". */
export const renderWeekdayDate = (date: string, locale: Locale) =>
    new Intl.DateTimeFormat(LOCALE_TAG[locale], {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC',
    }).format(new Date(date));

/**
 * The two ends of a period, the month only where it is needed: "maandag 4" and
 * "vrijdag 8 oktober".
 */
export const renderDateRange = ({ from, to }: { from: string; to: string }, locale: Locale) => ({
    from: from.slice(0, 7) === to.slice(0, 7)
        ? new Intl.DateTimeFormat(LOCALE_TAG[locale], { weekday: 'long', day: 'numeric', timeZone: 'UTC' })
            .format(new Date(from))
        : renderWeekdayDate(from, locale),
    to: renderWeekdayDate(to, locale),
});
