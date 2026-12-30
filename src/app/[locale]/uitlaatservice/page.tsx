'use client';

import Image from "next/image";
import Styles from "./uitlaatservice.module.scss";
import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WalkedoList } from "../../../../components/list/list";
import { WalkedoPricing } from "../../../../components/pricing/pricing";

/**
 * For the 16:9 photos. Their box is narrower than that, so it is the row height
 * that decides how wide the photo is drawn, not the number of columns.
 */
const WIDE_PHOTO_SIZES = '(min-width: 768px) 50vw, 82vw';

/**
 * The gallery in display order: the number of the photo (and of its alt text),
 * and how many of the twelve columns it gets. Every row adds up to twelve.
 * Phones show two columns, with the widest photos across both.
 */
const GALLERY: readonly { photo: number; columns: number; position?: string; sizes?: string }[] = [
    { photo: 4, columns: 6 },
    { photo: 5, columns: 3 },
    { photo: 7, columns: 3 },
    { photo: 2, columns: 3 },
    { photo: 10, columns: 5, position: '50% 15%' },
    { photo: 1, columns: 4 },
    { photo: 9, columns: 4, sizes: WIDE_PHOTO_SIZES },
    { photo: 3, columns: 2 },
    { photo: 8, columns: 2 },
    { photo: 6, columns: 4, sizes: WIDE_PHOTO_SIZES },
];

const STEPS = ['signup', 'meet', 'trial', 'subscription'] as const;

export default function Page() {
    const t = useTranslations('uitlaatservice');

    return (
        <>
            <div className={Styles.heroImage}>
                <Image priority fetchPriority='high' sizes='100vw' className={Styles.heroImageInner} fill={true}
                       alt={t('heroAlt')}
                       src={'/images/uitlaatservice/walkedo-uitlaatservice.webp'}/>
            </div>

            <div className={'container'}>

                <div className={Styles.heroIntroBlock}>
                    <h1 className={Styles.header}>{t('title')}</h1>
                    <p>{t('intro')}</p>
                </div>

                <div className={Styles.contentRow}>

                    <div className={Styles.contentBlock}>
                        <h2 className={Styles.sectionHeading}>{t('benefitsHeading')}</h2>
                        <p>{t('benefitsIntro')}</p>
                        <WalkedoList items={[
                            t('benefits.smallGroups'),
                            t('benefits.shortTravel'),
                            t('benefits.curatedGroups'),
                            t('benefits.extraServices'),
                        ]}/>
                    </div>

                    <div className={Styles.arnhemMapBlock}>
                        <h2 className={Styles.sectionHeading}>{t('mapHeading')}</h2>
                        <p>{t('mapBody')}</p>
                        <Image width={624 / 2} height={516 / 2} src={'/images/arnhem-map.svg'}
                               alt={t('mapAlt')}/>
                    </div>

                </div>

                <div className={Styles.contentHero}>

                    <div className={Styles.contentBlock}>
                        <h2 className={Styles.sectionHeading}>{t('subscriptionHeading')}</h2>
                        <p>
                            {t.rich('subscriptionBody', {
                                link: (chunks) => (
                                    <Link href={'/vrije-dagen'}>{chunks}</Link>
                                ),
                            })}
                        </p>
                    </div>
                    <WalkedoPricing defaultService={'uitlaatservice'}/>
                    <div className={Styles.calendarLink}>
                        <Image src={'/images/calendar.svg'} className={Styles.calendarIcon}
                               alt={t('calendarAlt')} width={20} height={20}/>
                        <Link href={'/vrije-dagen'} className={Styles.calendarLink}>
                            {t('calendarLink')}
                        </Link>
                    </div>
                </div>

                <div className={Styles.contentHero}>
                    <h2 className={Styles.sectionHeading}>{t('galleryHeading')}</h2>

                    <div className={Styles.galleryGrid}>
                        {GALLERY.map(({ photo, columns, position, sizes }) => (
                            <div key={photo}
                                 className={`${Styles.galleryItem} ${columns >= 5 ? Styles.galleryItemWide : ''}`}
                                 style={{ '--columns': columns } as React.CSSProperties}>
                                <Image src={`/images/uitlaatservice/honden-uitlaten-arnhem-${photo}.webp`}
                                       alt={t(`galleryAlt.${photo}`)}
                                       className={Styles.galleryImage}
                                       style={position ? { objectPosition: position } : undefined}
                                       fill={true}
                                       sizes={sizes ?? `(min-width: 768px) ${Math.max(columns * 8, 26)}vw, ${columns >= 5 ? 100 : 60}vw`}/>
                            </div>
                        ))}
                    </div>
                </div>


                <div className={Styles.contentHero}>
                    <h2 className={Styles.sectionHeading}>{t('stepsHeading')}</h2>
                    <p>{t('stepsIntro')}</p>

                    <div className={Styles.stepsContent}>
                        {STEPS.map((step, index) => (
                            <div className={Styles.stepsCard} key={step}>
                                <h3 className={Styles.stepHeader}>
                                    <div className={Styles.stepCircle}>
                                        <p>{index + 1}</p>
                                    </div>
                                    {t(`steps.${step}.title`)}
                                </h3>
                                <p>
                                    {step === 'signup'
                                        ? t.rich('steps.signup.body', {
                                            link: (chunks) => <Link href={'/aanmelden'}>{chunks}</Link>,
                                        })
                                        : t(`steps.${step}.body`)}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>

            </div>

        </>
    );
}
