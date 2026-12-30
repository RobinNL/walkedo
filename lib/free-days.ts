import { WORKDAYS_PER_WEEK } from "./pricing";

/**
 * The official Dutch national holidays shown on /vrije-dagen. Replace the dates
 * once a year; the year in the heading, the weekdays and the count of holidays
 * on a working day all follow from them.
 *
 * Source: rijksoverheid.nl, "Wanneer zijn de officiële feestdagen in Nederland?"
 *
 * `key` indexes into `freeDays.holidays` in the message catalogues.
 */
export const NATIONAL_HOLIDAYS = [
    { key: "newYear", date: "2027-01-01" },
    { key: "goodFriday", date: "2027-03-26" },
    { key: "easterSunday", date: "2027-03-28" },
    { key: "easterMonday", date: "2027-03-29" },
    { key: "kingsDay", date: "2027-04-27" },
    { key: "liberationDay", date: "2027-05-05" },
    { key: "ascensionDay", date: "2027-05-06" },
    { key: "whitSunday", date: "2027-05-16" },
    { key: "whitMonday", date: "2027-05-17" },
    { key: "christmasDay", date: "2027-12-25" },
    { key: "boxingDay", date: "2027-12-26" },
] as const;

export const HOLIDAYS_YEAR = Number(NATIONAL_HOLIDAYS[0].date.slice(0, 4));

/** The first and the last day off, both included. */
export interface DateRange {
    from: string;
    to: string;
}

/**
 * The days Walkedo chooses itself, in the same year as the holidays above. They
 * are part of DAYS_OFF in lib/pricing.ts.
 */
export const FIXED_DAYS_OFF: DateRange[] = [
    { from: "2027-10-04", to: "2027-10-08" },
    { from: "2027-12-20", to: "2027-12-24" },
    { from: "2027-12-27", to: "2027-12-31" },
];

/**
 * Reserved for a litter of puppies. Once there is a due date, `days` of these
 * become fixed: move those to FIXED_DAYS_OFF and set this to null, which removes
 * the paragraph from the page.
 */
export const PENCILLED_IN: (DateRange & { days: number }) | null =
    { from: "2027-07-12", to: "2027-09-17", days: 25 };

/** Whether a yyyy-mm-dd date falls on Monday to Friday. */
export function isWorkday(date: string): boolean {
    // A date-only string parses as UTC, so the weekday has to be read as UTC.
    const weekday = new Date(date).getUTCDay();
    return weekday >= 1 && weekday <= WORKDAYS_PER_WEEK;
}
