import Image from "next/image";
import Styles from "./dagopvang.module.scss";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoList } from "../../../../components/list/list";
import { WalkedoPricing } from "../../../../components/pricing/pricing";
import { WalkedoButton } from "../../../../components/button/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import React from "react";

/**
 * The gallery in display order. The photos were numbered in that order too, so
 * the number is also that of the file and of its alt text.
 *
 * `shape` sets the box: `large` and `tall` are two rows high, `small` is one.
 * `columns` is its share of the twelve desktop columns. On a phone only `large`
 * spans the full width. The order matters: each group fills its own rectangle on
 * both layouts, so moving a photo to another group leaves a hole.
 */
const GALLERY: readonly {
    photo: number;
    shape: 'large' | 'tall' | 'small';
    columns: number;
    position?: string;
}[] = [
    { photo: 1, shape: 'large', columns: 8 },
    { photo: 2, shape: 'small', columns: 4, position: '50% 38%' },
    { photo: 3, shape: 'small', columns: 4, position: '28% 0%' },

    { photo: 4, shape: 'tall', columns: 3 },
    { photo: 5, shape: 'small', columns: 5, position: '30% 20%' },
    { photo: 6, shape: 'tall', columns: 4 },
    { photo: 7, shape: 'small', columns: 5 },

    { photo: 8, shape: 'small', columns: 4, position: '70% 50%' },
    { photo: 9, shape: 'large', columns: 8 },
    { photo: 10, shape: 'small', columns: 4 },

    { photo: 11, shape: 'tall', columns: 4 },
    { photo: 12, shape: 'small', columns: 4 },
    { photo: 13, shape: 'tall', columns: 4 },
    { photo: 14, shape: 'small', columns: 4 },
];

const GALLERY_SHAPES = {
    large: Styles.galleryItemLarge,
    tall: Styles.galleryItemTall,
    small: '',
};

/**
 * `cover` draws a photo wider than its box when the box is the narrower shape.
 * On a phone that goes for every box that is half the screen wide.
 */
const GALLERY_SIZES = {
    large: '(min-width: 1440px) 870px, (min-width: 768px) 62vw, 100vw',
    tall: '(min-width: 1440px) 460px, (min-width: 768px) 33vw, 52vw',
    small: '(min-width: 1440px) 540px, (min-width: 768px) 38vw, 60vw',
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('dagopvang');

    return (
        <>
            <div className={Styles.heroImage}>
                <Image priority fetchPriority='high' sizes='100vw' className={Styles.heroImageInner} fill={true}
                       alt={t('heroAlt')}
                       objectPosition={'50% 50%'}
                       src={'/images/opvang/dagopvang.webp'}/>
            </div>

            <div className={'container'}>

                <div className={Styles.heroIntroBlock}>
                    <h1 className={Styles.header}>{t('title')}</h1>
                    <h2 className={Styles.subheader}>{t('subtitle')}</h2>
                    <p>{t('intro')}</p>
                    <p className={Styles.crossLink}>
                        {t.rich('crossLinkText', {
                            link: (chunks) => (
                                <Link className={Styles.rulesLink} href={'/opvang'}>{chunks}</Link>
                            ),
                        })}
                    </p>
                </div>

                <div className={Styles.contentRow}>

                    <div className={Styles.contentBlock}>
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

                    <div className={Styles.dagopvangHondImage}>
                        {/*
                          * Same fix as the matching image on /opvang: the
                          * `sizes` string was invalid media-query syntax.
                          *
                          * The 80% 50% crop is unchanged -- it was already being
                          * applied. Production emits
                          *   style="...;object-position:80% 50%;..."
                          * and so does this, byte for byte. Moving it from a
                          * prop into `style` is spelling, not behaviour.
                          */}
                        <Image sizes={'(min-width: 995px) 50vw, 100vw'}
                               style={{ objectPosition: '80% 50%' }}
                               fill={true}
                               className={Styles.dagopvangHondImageInner}
                               src={'/images/opvang/dagopvang-walkedo-arnhem.webp'}
                               alt={t('dogImageAlt')}/>
                    </div>

                </div>

                <div>
                    <h2 className={Styles.sectionHeading}>{t('pricingHeading')}</h2>

                    <WalkedoPricing defaultService={'dagopvang'}/>

                    <p>
                        {t.rich('rulesText', {
                            link: (chunks) => (
                                <Link className={Styles.rulesLink} href={'/opvang/voorwaarden'}>{chunks}</Link>
                            ),
                        })}
                    </p>

                    <Link className={Styles.signupCta} href={'/aanmelden?service=opvang'}>
                        <WalkedoButton fullWidth={true} label={t('cta')}/>
                    </Link>

                </div>

                <div className={Styles.contentHero}>
                    <h2 className={Styles.sectionHeading}>{t('galleryHeading')}</h2>

                    <div className={Styles.galleryGrid}>
                        {GALLERY.map(({ photo, shape, columns, position }) => (
                            <div key={photo}
                                 className={`${Styles.galleryItem} ${GALLERY_SHAPES[shape]}`}
                                 style={{ '--columns': columns } as React.CSSProperties}>
                                <Image src={`/images/dagopvang/dagopvang-arnhem-${photo}.webp`}
                                       alt={t(`galleryAlt.${photo}`)}
                                       className={Styles.galleryImage}
                                       style={position ? { objectPosition: position } : undefined}
                                       fill={true}
                                       sizes={GALLERY_SIZES[shape]}/>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </>
    );
}
