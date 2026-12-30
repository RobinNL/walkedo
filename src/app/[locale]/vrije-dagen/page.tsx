import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Styles from "./vrije-dagen.module.scss";
import { Link } from "@/i18n/navigation";
import { ogImage, pageMetadata } from "@/i18n/metadata";
import { renderWeekdayDate } from "@/app/shared/render-data";
import type { Locale } from "@/i18n/routing";
import { WalkedoList } from "../../../../components/list/list";
import { PageHero } from "../../../../components/page-hero/page-hero";
import { HOLIDAYS_YEAR, isWorkday, NATIONAL_HOLIDAYS } from "../../../../lib/free-days";
import {
    DAYS_OFF,
    formatPrice,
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
        price: formatPrice(monthlyPrice(service, 1)),
    });

    return (
        <>
            <PageHero src={'/images/berichten/vrije-dagen-kalender.jpg'} alt={t('heroAlt')}
                      className={Styles.hero}/>

            <div className={'container'}>
                <div className={Styles.content}>
                    <h1 className={Styles.title}>{t('title')}</h1>
                    <p className={Styles.intro}>{t('intro')}</p>

                    <h2 className={Styles.heading}>{t('workdaysHeading')}</h2>
                    <p>{t('workdaysBody')}</p>

                    <h2 className={Styles.heading}>{t('daysOffHeading', { days: DAYS_OFF })}</h2>
                    <p>{t('daysOffBody', { days: DAYS_OFF, weeks: WEEKS_OFF, paidWeeks: PAID_WEEKS })}</p>
                    <WalkedoList items={[calculation('uitlaatservice'), calculation('dagopvang')]}/>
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

                    <h2 className={Styles.heading}>{t('holidaysHeading', { year: HOLIDAYS_YEAR })}</h2>
                    <p>
                        {t('holidaysBody', {
                            days: DAYS_OFF,
                            year: HOLIDAYS_YEAR,
                            count: NATIONAL_HOLIDAYS.filter(({ date }) => isWorkday(date)).length,
                        })}
                    </p>
                    <table className={Styles.holidays}>
                        <thead>
                        <tr>
                            <th scope={'col'}>{t('table.holiday')}</th>
                            <th scope={'col'}>{t('table.date')}</th>
                            <th scope={'col'}>{t('table.workday')}</th>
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
        </>
    );
}
