import Image from "next/image";
import Styles from "./uitlaatservice.module.scss";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WalkedoButtonLink } from "../../../../components/button/button-link";
import { WalkedoList } from "../../../../components/list/list";
import { PageHero } from "../../../../components/page-hero/page-hero";
import { Photo } from "../../../../components/photo/photo";
import { WalkedoPricing } from "../../../../components/pricing/pricing";
import { Reviews } from "../../../../components/reviews/reviews";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const SIGNUP = '/aanmelden?service=uitlaten';

/**
 * The gallery in display order: the number of the photo (and of its alt text),
 * and how many of the twelve columns it gets. Phones show two columns, with the
 * widest photos across both.
 */
const GALLERY: readonly { photo: number; columns: number; position?: string }[] = [
    { photo: 4, columns: 6 },
    { photo: 5, columns: 3 },
    { photo: 7, columns: 3 },
    { photo: 2, columns: 3 },
    { photo: 10, columns: 5, position: '50% 15%' },
    { photo: 1, columns: 4 },
    { photo: 9, columns: 4 },
    { photo: 3, columns: 2 },
    { photo: 8, columns: 2 },
    { photo: 6, columns: 4 },
];

const STEPS = ['signup', 'meet', 'trial', 'subscription'] as const;

/** Paw prints between two steps. */
const PAWS_PER_STEP = 5;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations('uitlaatservice');
    const nav = await getTranslations('nav');

    return (
        <>
            <PageHero src={'/images/portretten/hond-winterheide-arnhem.webp'} alt={t('heroAlt')}
                      position={'50% 58%'} positionSmall={'30% 50%'}/>

            <section className={Styles.intro}>
                <h1 className={Styles.header}>{t('title')}</h1>
                <p className={Styles.introText}>{t('intro')}</p>
            </section>

            <section className={Styles.benefits}>
                <div>
                    <h2 className={Styles.sectionHeading}>{t('benefitsHeading')}</h2>
                    <p className={Styles.benefitsIntro}>{t('benefitsIntro')}</p>
                    <WalkedoList items={[
                        t('benefits.smallGroups'),
                        t('benefits.shortTravel'),
                        t('benefits.puppyGroups'),
                        t('benefits.curatedGroups'),
                        t('benefits.extraServices'),
                    ]}/>
                </div>
                <div className={Styles.map}>
                    <h2 className={Styles.mapHeading}>{t('mapHeading')}</h2>
                    <p>{t('mapBody')}</p>
                    <Image width={300} height={248} src={'/images/arnhem-map.svg'} alt={t('mapAlt')}/>
                </div>
            </section>

            <section className={Styles.subscription}>
                <div className={Styles.subscriptionInner}>
                    <div className={Styles.subscriptionText}>
                        <h2 className={Styles.sectionHeading}>{t('subscriptionHeading')}</h2>
                        <p>
                            {t.rich('subscriptionBody', {
                                link: (chunks) => (
                                    <Link className={Styles.textLink}
                                          href={'/posts/introductie-abonnementen'}>{chunks}</Link>
                                ),
                            })}
                        </p>
                    </div>
                    <WalkedoPricing defaultService={'uitlaatservice'}/>
                    <div className={Styles.subscriptionActions}>
                        <WalkedoButtonLink href={SIGNUP} label={nav('signup')}/>
                        <Link href={'/posts/vrije-dagen-2026'} className={Styles.calendarLink}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.8"
                                 strokeLinecap="round" strokeLinejoin="round" aria-hidden={true}>
                                <path d="M2.5 4.5h15v13h-15zM2.5 8.5h15M6.5 2v4M13.5 2v4"/>
                            </svg>
                            <span>{t('calendarLink')}</span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className={Styles.gallery}>
                <h2 className={Styles.sectionHeading}>{t('galleryHeading')}</h2>
                <div className={Styles.galleryGrid}>
                    {GALLERY.map(({ photo, columns, position }) => (
                        <div key={photo}
                             className={`${Styles.galleryItem} ${columns >= 5 ? Styles.galleryItemWide : ''}`}
                             style={{ '--columns': columns } as React.CSSProperties}>
                            <Photo src={`/images/uitlaatservice/honden-uitlaten-arnhem-${photo}.webp`}
                                   alt={t(`galleryAlt.${photo}`)}
                                   sizes={`(min-width: 768px) ${Math.max(Math.round(columns * 8), 26)}vw, ${columns >= 5 ? 100 : 60}vw`}
                                   position={position} className={Styles.galleryPhoto}/>
                        </div>
                    ))}
                </div>
            </section>

            <section className={Styles.steps}>
                <h2 className={Styles.sectionHeading}>{t('stepsHeading')}</h2>
                <p className={Styles.stepsIntro}>{t('stepsIntro')}</p>

                <ol className={Styles.stepsContent}>
                    {STEPS.map((step, index) => (
                        <li className={Styles.stepsCard} key={step}>
                            <div className={Styles.stepTrail} aria-hidden={true}>
                                <span className={Styles.stepCircle}>{index + 1}</span>
                                {index < STEPS.length - 1
                                    ? Array.from({ length: PAWS_PER_STEP }, (_, paw) => (
                                        <Image key={paw} src={'/images/dog-paw.svg'} alt={''} width={17} height={17}
                                               className={Styles.paw}
                                               style={{ '--i': index * (PAWS_PER_STEP + 1) + paw } as React.CSSProperties}/>
                                    ))
                                    : null}
                            </div>
                            <h3 className={Styles.stepHeader}>{t(`steps.${step}.title`)}</h3>
                            <p>
                                {step === 'signup'
                                    ? t.rich('steps.signup.body', {
                                        link: (chunks) => (
                                            <Link className={Styles.textLink} href={SIGNUP}>{chunks}</Link>
                                        ),
                                    })
                                    : t(`steps.${step}.body`)}
                            </p>
                        </li>
                    ))}
                </ol>

                <div className={Styles.stepsFooter}>
                    <WalkedoButtonLink href={SIGNUP} label={nav('signup')}/>
                    <Reviews items={['huub']}/>
                </div>
            </section>
        </>
    );
}
