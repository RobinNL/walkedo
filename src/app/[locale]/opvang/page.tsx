import Styles from "./opvang.module.scss";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoButtonLink } from "../../../../components/button/button-link";
import { WalkedoList } from "../../../../components/list/list";
import { PageHero } from "../../../../components/page-hero/page-hero";
import { Photo } from "../../../../components/photo/photo";
import { Reviews } from "../../../../components/reviews/reviews";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('opvang');

    return (
        <>
            <PageHero src={'/images/opvang/hond-slaapt-dagopvang-arnhem.webp'} alt={t('heroAlt')}
                      position={'50% 60%'} positionSmall={'88% 50%'} className={Styles.hero}/>

            <section className={Styles.intro}>
                <div>
                    <h1 className={Styles.header}>{t('title')}</h1>
                    <h2 className={Styles.subheader}>{t('subtitle')}</h2>
                </div>
                <div className={Styles.introText}>
                    <p>{t('intro')}</p>
                    <p className={Styles.crossLink}>
                        {t.rich('crossLinkText', {
                            link: (chunks) => (
                                <Link className={Styles.textLink} href={'/dagopvang'}>{chunks}</Link>
                            ),
                        })}
                    </p>
                </div>
            </section>

            <section className={Styles.benefits}>
                <div className={Styles.benefitsText}>
                    <h2 className={Styles.sectionHeading}>{t('benefitsHeading')}</h2>
                    <p>{t('benefitsIntro')}</p>
                    <WalkedoList items={[
                        t('benefits.weekendOrHoliday'),
                        t('benefits.fixedRate'),
                        t('benefits.company'),
                        t('benefits.joinsWalks'),
                        t('benefits.insideOutside'),
                    ]}/>
                </div>
                <Photo src={'/images/opvang/terrier-op-bank-opvang-arnhem.webp'} alt={t('sofaImageAlt')}
                       sizes={'(min-width: 901px) 78vw, 100vw'} position={'62% 50%'}
                       className={Styles.benefitsPhoto}/>
            </section>

            <section className={Styles.rates}>
                <div className={Styles.ratesRow}>
                    <div>
                        <h2 className={Styles.sectionHeading}>{t('pricingHeading')}</h2>
                        <table className={Styles.ratesTable}>
                            <thead>
                            <tr>
                                <th scope={'col'}>{t('table.rates')}</th>
                                <th scope={'col'}>{t('table.highSeason')}</th>
                                <th scope={'col'}>{t('table.lowSeason')}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <th scope={'row'}>{t('table.daysOneToSix')}</th>
                                <td>€30,-</td>
                                <td>€25,-</td>
                            </tr>
                            <tr>
                                <th scope={'row'}>{t('table.daysSevenPlus')}</th>
                                <td>€25,-</td>
                                <td>€20,-</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className={Styles.ratesText}>
                        <p>
                            {t.rich('dayCarePricingText', {
                                link: (chunks) => (
                                    <Link className={Styles.textLink} href={'/dagopvang'}>{chunks}</Link>
                                ),
                            })}
                        </p>
                        <p>
                            {t.rich('rulesText', {
                                link: (chunks) => (
                                    <Link className={Styles.textLink} href={'/opvang/voorwaarden'}>{chunks}</Link>
                                ),
                            })}
                        </p>
                        <WalkedoButtonLink href={'/aanmelden?service=opvang'} label={t('cta')}
                                           fullWidth={true} className={Styles.signupCta}/>
                    </div>
                </div>
                <Reviews items={['jacco']} className={Styles.review}/>
            </section>
        </>
    );
}
