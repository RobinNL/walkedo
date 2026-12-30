/**
 * The one place the subscription rates live. The pricing blocks, the JSON-LD
 * offers and the /vrije-dagen explanation all read from here, so they cannot
 * drift apart.
 */

export type PricingService = "uitlaatservice" | "dagopvang";

/** Price in euros of a single walk, or a single day of daycare. */
export const RATES: Record<PricingService, number> = {
    uitlaatservice: 15,
    dagopvang: 20,
};

const WEEKS_PER_YEAR = 52;

/** Walkedo works Monday to Friday. */
export const WORKDAYS_PER_WEEK = 5;

/** Weeks off per year that clients do not pay for. */
export const WEEKS_OFF = 8;

/** The same time off, counted in working days. National holidays come on top. */
export const DAYS_OFF = WEEKS_OFF * WORKDAYS_PER_WEEK;

/** Weeks a subscription is actually charged for. */
export const PAID_WEEKS = WEEKS_PER_YEAR - WEEKS_OFF;

/**
 * The subscriptions on offer, as a number of days per week. Five days a week is
 * deliberately not listed, even though Walkedo works five days.
 */
export const TIERS = [1, 2, 3, 4] as const;

/**
 * rate x days per week x (52 - 8) weeks, spread over twelve equal months. Only for
 * showing the calculation; what a client pays is `monthlyPrice`.
 */
export function calculatedMonthlyPrice(service: PricingService, daysPerWeek: number): number {
    const cents = (RATES[service] * 100 * daysPerWeek * PAID_WEEKS) / 12;
    return Math.round(cents) / 100;
}

/** What a subscription costs per month: the calculated amount, rounded up to whole euros. */
export function monthlyPrice(service: PricingService, daysPerWeek: number): number {
    return Math.ceil(calculatedMonthlyPrice(service, daysPerWeek));
}

/** Whether rounding changes the price, so whether it needs explaining. */
export function isRounded(service: PricingService, daysPerWeek: number): boolean {
    return monthlyPrice(service, daysPerWeek) !== calculatedMonthlyPrice(service, daysPerWeek);
}

/** €74 or €73,33. Dutch notation in both languages, as on the rest of the site. */
export function formatPrice(amount: number): string {
    return `€${Number.isInteger(amount) ? amount : amount.toFixed(2).replace(".", ",")}`;
}
