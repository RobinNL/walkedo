import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Styles from "./vrije-dagen.module.scss";
import { Link } from "@/i18n/navigation";
import { ogImage, pageMetadata } from "@/i18n/metadata";
import { renderDateRange, renderWeekdayDate } from "@/app/shared/render-data";
import type { Locale } from "@/i18n/routing";
import { WalkedoList } from "../../../../components/list/list";
import {
    FIXED_DAYS_OFF,
    HOLIDAYS_YEAR,
    isWorkday,
    NATIONAL_HOLIDAYS,
    PENCILLED_IN,
    type DateRange,
} from "../../../../lib/free-days";
import {
    calculatedMonthlyPrice,
    DAYS_OFF,
    formatPrice,
    isRounded,
    monthlyPrice,
    PAID_WEEKS,
    RATES,
    WEEKS_OFF,
    type PricingService,
} from "../../../../lib/pricing";

export async function generateMetadata(
    { params }: { params: Promise<{ locale: string }> },
): Promise<Metadata> {
    return pageMetadata({
        locale: (await params).locale as Locale,
        key: 'freeDays',
        path: '/vrije-dagen',
        image: ogImage('vrije-dagen'),
    });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const locale = (await params).locale as Locale;
    setRequestLocale(locale);
    const t = await getTranslations('freeDays');

    const calculation = (service: PricingService) => t(`calculation.${service}`, {
        rate: RATES[service],
        paidWeeks: PAID_WEEKS,
        calculated: formatPrice(calculatedMonthlyPrice(service, 1)),
        rounded: String(isRounded(service, 1)),
        price: formatPrice(monthlyPrice(service, 1)),
    });

    // On its own line in a list, so it starts with a capital: Dutch weekdays do not.
    const period = (range: DateRange) => {
        const text = t('period', renderDateRange(range, locale));
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    return (
        <div>
            <div className={Styles.heroImage}>
                <Image priority fetchPriority='high' sizes='100vw' className={Styles.heroImageInner} fill={true}
                       alt={t('heroAlt')} src={'/images/berichten/vrije-dagen-kalender.webp'}/>
            </div>

            <div className={'container'}>
                <div className={Styles.content}>
                    <h1 className={Styles.title}>{t('title')}</h1>
                    <p>{t('intro')}</p>

                    <h2 className={Styles.heading}>{t('workdaysHeading')}</h2>
                    <p>{t('workdaysBody')}</p>

                    <h2 className={Styles.heading}>{t('daysOffHeading', { days: DAYS_OFF })}</h2>
                    <p>{t('daysOffBody', { days: DAYS_OFF, weeks: WEEKS_OFF, paidWeeks: PAID_WEEKS })}</p>
                    <WalkedoList items={[calculation('uitlaatservice'), calculation('dagopvang')]}/>
                    <p>{t('roundedNote')}</p>
                    <p>
                        {t.rich('pricesText', {
                            walks: (chunks) => (
                                <Link className={Styles.link} href={'/uitlaatservice'}>{chunks}</Link>
                            ),
                            daycare: (chunks) => (
                                <Link className={Styles.link} href={'/dagopvang'}>{chunks}</Link>
                            ),
                        })}
                    </p>

                    <h2 className={Styles.heading}>{t('plannedHeading', { year: HOLIDAYS_YEAR })}</h2>
                    {PENCILLED_IN && (
                        <>
                            <h3 className={Styles.subheading}>{t('pencilledHeading')}</h3>
                            <p>{t('pencilledBody', { days: PENCILLED_IN.days })}</p>
                            <WalkedoList items={[period(PENCILLED_IN)]}/>
                            <p>{t('pencilledNote')}</p>
                        </>
                    )}
                    <h3 className={Styles.subheading}>{t('fixedHeading')}</h3>
                    <WalkedoList items={FIXED_DAYS_OFF.map(period)}/>

                    <h2 className={Styles.heading}>{t('holidaysHeading', { year: HOLIDAYS_YEAR })}</h2>
                    <p>
                        {t('holidaysBody', {
                            days: DAYS_OFF,
                            year: HOLIDAYS_YEAR,
                            count: NATIONAL_HOLIDAYS.filter(({ date }) => isWorkday(date)).length,
                        })}
                    </p>
                    <table>
                        <thead>
                        <tr>
                            <th>{t('table.holiday')}</th>
                            <th>{t('table.date')}</th>
                            <th>{t('table.workday')}</th>
                        </tr>
                        </thead>
                        <tbody>
                        {NATIONAL_HOLIDAYS.map(({ key, date }) => (
                            <tr key={key}>
                                <td>{t(`holidays.${key}`)}</td>
                                <td>
                                    <time dateTime={date}>{renderWeekdayDate(date, locale)}</time>
                                </td>
                                <td>{isWorkday(date) ? t('table.yes') : t('table.no')}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <p className={Styles.terms}>
                        {t.rich('termsText', {
                            link: (chunks) => (
                                <Link className={Styles.link} href={'/documenten'}>{chunks}</Link>
                            ),
                        })}
                    </p>
                </div>
            </div>
        </div>
    );
}
