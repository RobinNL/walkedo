import Image from "next/image";
import Styles from "./norhern-inuit.module.scss";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoButtonLink } from "../../../../components/button/button-link";
import { KodaLogo } from "../../../../components/koda-logo/koda-logo";
import { WalkedoList } from "../../../../components/list/list";
import { PageHero } from "../../../../components/page-hero/page-hero";
import { Photo } from "../../../../components/photo/photo";
import type { Locale } from "@/i18n/routing";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('northernInuit');

    const benefitRace: string[] = [
        t('traits.family'),
        t('traits.alone'),
        t('traits.guard'),
        t('traits.intelligent'),
        t('traits.walks'),
        t('traits.pack'),
    ];

    return (
        <>
            <PageHero src={'/images/portretten/northern-inuit-rotsen-sonsbeek-arnhem.webp'} alt={t('heroAlt')}
                      position={'50% 60%'} positionSmall={'44% 50%'} className={Styles.hero}>
                <div className={Styles.heroLight} aria-hidden={true}></div>
            </PageHero>

            <section className={Styles.intro}>
                <h1 className={Styles.header}>{t('title')}</h1>
                <p className={Styles.introText}>{t('intro')}</p>
            </section>

            <section className={Styles.traits}>
                <div className={Styles.portrait}>
                    <div className={Styles.portraitStage}>
                        <Image src={'/images/portretten/northern-inuit-koda-winterheide-staand.webp'}
                               alt={t('portraitAlt')} fill={true}
                               sizes={'(min-width: 932px) 50vw, (min-width: 901px) 466px, 100vw'}/>
                        <KodaLogo className={Styles.portraitLogo} trigger={'scroll'}/>
                    </div>
                </div>
                <div className={Styles.traitsText}>
                    <h2 className={Styles.sectionHeading}>{t('traitsHeading')}</h2>
                    <WalkedoList items={benefitRace}/>
                </div>
            </section>

            <section className={Styles.puppies}>
                <div>
                    <Photo src={'/images/inuit-dog/northern-inuit-dog-parent-child.jpg'}
                           alt={t('motherAlt')}
                           sizes={'(min-width: 1440px) 756px, (min-width: 901px) 55vw, 100vw'}
                           className={Styles.motherPhoto}/>
                    <div className={Styles.puppiesText}>
                        <h2 className={Styles.puppiesHeading}>{t('puppyHeading')}</h2>
                        <p>{t('puppyBody')}</p>
                        <WalkedoButtonLink href={'/aanmelden?service=puppy'} label={t('puppyCta')}
                                           fullWidth={true}/>
                    </div>
                </div>
                <Photo src={'/images/inuit-dog/pups-northern-inuit-dog.jpeg'}
                       alt={t('pupsAlt')}
                       sizes={'(min-width: 1440px) 540px, (min-width: 901px) 40vw, 100vw'} position={'42% 50%'}
                       className={Styles.pupsPhoto}/>
            </section>
        </>
    );
}
