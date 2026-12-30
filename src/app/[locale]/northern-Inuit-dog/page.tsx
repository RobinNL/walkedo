import Styles from "@/app/[locale]/northern-Inuit-dog/norhern-inuit.module.scss";
import Image from "next/image";
import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoList } from "../../../../components/list/list";
import { Link } from "@/i18n/navigation";
import { WalkedoButton } from "../../../../components/button/button";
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
        <main>
            <div className={Styles.heroImage}>
                {/* Up to 900px the height (600px) decides how wide the 3:2 photo is drawn. */}
                <Image priority sizes='(max-width: 900px) 900px, 100vw'
                       className={Styles.heroImageInner} fill={true}
                       alt={t('heroAlt')}
                       src={'/images/casting/ede-2026/koda-zandpad-rijp.webp'}/>
                <div className={Styles.heroLight} aria-hidden={true}></div>
            </div>
            <div className={'container'}>

                <h1 className={Styles.header}>{t('title')}</h1>

                <p className={Styles.mainHeroContentWrap}>{t('intro')}</p>

                <div className={Styles.contentRow}>

                    <div className={Styles.contentBlock}>
                        <h2 className={Styles.sectionHeading}>{t('traitsHeading')}</h2>
                        <WalkedoList items={benefitRace}/>
                    </div>

                    <div className={Styles.asideBlock}>
                        {/*
                          * `.contentRow` is a column until 768px and a row above
                          * it, with `.asideBlock` capped at max-width 768px.
                          * Without a `sizes`, next/image would assume 100vw and
                          * fetch the widest variant for a 300px-tall aside.
                          */}
                        <Image fill={true} className={Styles.asideBlockImage}
                               sizes={'(min-width: 768px) 50vw, 100vw'}
                               src={'/images/inuit-dog/pups-northern-inuit-dog.webp'}
                               alt={t('pupsAlt')}/>
                    </div>

                </div>

                <div className={Styles.puppyContainer}>
                    <h2 className={Styles.sectionHeading}>{t('puppyHeading')}</h2>
                    <p>{t('puppyBody')}</p>
                    <Link className={Styles.puppyContainerCta} href={'/aanmelden?service=puppy'}>
                        <WalkedoButton fullWidth={true} label={t('puppyCta')}/>
                    </Link>
                </div>

            </div>
        </main>
    );
}
