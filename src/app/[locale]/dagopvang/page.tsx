import Styles from "./dagopvang.module.scss";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoButtonLink } from "../../../../components/button/button-link";
import { WalkedoList } from "../../../../components/list/list";
import { PageHero } from "../../../../components/page-hero/page-hero";
import { Photo } from "../../../../components/photo/photo";
import { WalkedoPricing } from "../../../../components/pricing/pricing";
import { Reviews } from "../../../../components/reviews/reviews";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('dagopvang');

    return (
        <>
            <PageHero src={'/images/opvang/dagopvang.jpg'} alt={t('heroAlt')}
                      position={'50% 60%'} positionSmall={'44% 50%'} className={Styles.hero}/>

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
                                <Link className={Styles.textLink} href={'/opvang'}>{chunks}</Link>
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
                <Photo src={'/images/opvang/hond-in-mand-dagopvang-arnhem.webp'} alt={t('dogImageAlt')}
                       sizes={'(min-width: 901px) 78vw, 100vw'} position={'34% 50%'}
                       className={Styles.benefitsPhoto}/>
            </section>

            <section className={Styles.rates}>
                <h2 className={Styles.ratesHeading}>{t('pricingHeading')}</h2>
                <WalkedoPricing defaultService={'dagopvang'}/>
                <div className={Styles.ratesFooter}>
                    <p>
                        {t.rich('rulesText', {
                            link: (chunks) => (
                                <Link className={Styles.textLink} href={'/opvang/voorwaarden'}>{chunks}</Link>
                            ),
                        })}
                    </p>
                    <WalkedoButtonLink href={'/aanmelden?service=opvang'} label={t('cta')} fullWidth={true}/>
                </div>
                <Reviews items={['jacco']} className={Styles.review}/>
            </section>
        </>
    );
}
